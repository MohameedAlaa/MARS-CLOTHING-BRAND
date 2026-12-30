from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.auth.dependencies import get_current_user, get_optional_user, limit
from app.core.rate_limit import RateLimiter
from app.database.session import get_db
from app.models import Order, User
from app.schemas.order import OrderIn, OrderLookup, OrderOut
from app.services import order_service

router = APIRouter()

order_limiter = RateLimiter(20, 600, "Too many orders from here. Wait a few minutes.")
lookup_limiter = RateLimiter(15, 300, "Too many tries. Wait a few minutes, then try again.")


@router.post(
    "",
    response_model=OrderOut,
    status_code=status.HTTP_201_CREATED,
    dependencies=[limit(order_limiter)],
)
def create_order(
    payload: OrderIn,
    user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    """Place an order, as a guest or into the signed-in account."""
    return order_service.place_order(db, payload, user)


@router.get("", response_model=list[OrderOut])
def my_orders(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return db.scalars(
        select(Order)
        .options(selectinload(Order.items))
        .where(Order.user_id == user.id)
        .order_by(Order.id.desc())
    ).all()


@router.post("/lookup", response_model=OrderOut, dependencies=[limit(lookup_limiter)])
def look_up_order(payload: OrderLookup, db: Session = Depends(get_db)):
    """Find a guest's order. The number alone is not enough."""
    order = db.scalar(
        select(Order).where(Order.number == payload.number.upper(), Order.phone == payload.phone)
    )
    if order is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "No order matches that number and phone.")
    return order
