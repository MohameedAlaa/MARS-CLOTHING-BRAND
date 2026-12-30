"""Placing orders and moving stock."""

import secrets
from collections import Counter

from fastapi import HTTPException
from sqlalchemy import select, update
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session, joinedload

from app.models import Order, OrderItem, User, Variant
from app.schemas.order import OrderIn

# Which status may follow which. A delivered or cancelled order is finished.
NEXT = {
    "placed": {"shipped", "cancelled"},
    "shipped": {"delivered", "cancelled"},
    "delivered": set(),
    "cancelled": set(),
}
# No 0, O, 1 or I, which are easy to mix up when read over the phone.
LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"


def place_order(db: Session, data: OrderIn, user: User | None) -> Order:
    request_id = str(data.request_id)
    if earlier := db.scalar(select(Order).where(Order.request_id == request_id)):
        return earlier

    wanted = Counter()
    for line in data.items:
        wanted[line.variant_id] += line.quantity
    variants = db.scalars(
        select(Variant).options(joinedload(Variant.product)).where(Variant.id.in_(wanted))
    ).all()
    if len(variants) != len(wanted) or not all(v.product.active for v in variants):
        raise HTTPException(409, "Something in your bag is no longer sold. Remove it to continue")

    total = sum(v.product.price * wanted[v.id] for v in variants)
    if total != data.expected_total:
        raise HTTPException(409, "A price changed while you were shopping. Check your bag again")

    # In id order, so two orders for the same sizes cannot wait on each other forever.
    for variant in sorted(variants, key=lambda v: v.id):
        quantity = wanted[variant.id]
        taken = db.execute(
            update(Variant)
            .where(Variant.id == variant.id, Variant.stock >= quantity)
            .values(stock=Variant.stock - quantity)
            .execution_options(synchronize_session=False)
        )
        if taken.rowcount != 1:
            name, size = variant.product.name, variant.size
            db.rollback()
            left = db.scalar(select(Variant.stock).where(Variant.id == variant.id))
            count = f"only {left} left" if left else "sold out"
            raise HTTPException(
                409, f"{name} in size {size} is {count}. Change your bag to continue"
            )

    order = Order(
        number="MARS-" + "".join(secrets.choice(LETTERS) for _ in range(6)),
        request_id=request_id,
        user_id=user.id if user else None,
        total=total,
        items=[
            OrderItem(
                variant_id=v.id,
                name=f"{v.product.name}, {v.product.color.lower()}",
                size=v.size,
                image=v.product.images[0],
                price=v.product.price,
                quantity=wanted[v.id],
            )
            for v in variants
        ],
        **data.model_dump(include={"name", "phone", "governorate", "address", "note"}),
    )
    db.add(order)
    try:
        db.commit()
    except IntegrityError:
        # The same checkout arrived twice at once and the other one won.
        db.rollback()
        if earlier := db.scalar(select(Order).where(Order.request_id == request_id)):
            return earlier
        raise
    return order


def change_status(db: Session, number: str, status: str) -> Order:
    order = db.scalar(select(Order).where(Order.number == number))
    if order is None:
        raise HTTPException(404, "No order has that number")
    if status not in NEXT[order.status]:
        raise HTTPException(409, f"This order is {order.status}, so it cannot become {status}")
    moved = db.execute(
        update(Order)
        .where(Order.id == order.id, Order.status == order.status)
        .values(status=status)
        .execution_options(synchronize_session=False)
    )
    if moved.rowcount != 1:
        db.rollback()
        raise HTTPException(409, "Someone else just changed this order. Refresh to see it")
    if status == "cancelled":
        for item in order.items:
            db.execute(
                update(Variant)
                .where(Variant.id == item.variant_id)
                .values(stock=Variant.stock + item.quantity)
                .execution_options(synchronize_session=False)
            )
    db.commit()
    db.refresh(order)
    return order
