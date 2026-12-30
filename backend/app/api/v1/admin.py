from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.auth.dependencies import require_admin
from app.database.session import get_db
from app.models import Message, Order
from app.schemas.common import Status
from app.schemas.message import MessageOut
from app.schemas.order import OrderOut, StatusIn
from app.schemas.product import ProductEdit, ProductOut
from app.services import order_service, product_service

router = APIRouter(dependencies=[Depends(require_admin)])

PAGE = 50


@router.get("/orders", response_model=list[OrderOut])
def list_orders(
    status: Status | None = None, skip: int = Query(0, ge=0), db: Session = Depends(get_db)
):
    query = select(Order).options(selectinload(Order.items)).order_by(Order.id.desc())
    if status:
        query = query.where(Order.status == status)
    return db.scalars(query.offset(skip).limit(PAGE)).all()


@router.put("/orders/{number}/status", response_model=OrderOut)
def set_order_status(number: str, payload: StatusIn, db: Session = Depends(get_db)):
    return order_service.change_status(db, number, payload.status)


@router.get("/products", response_model=list[ProductOut])
def list_products(db: Session = Depends(get_db)):
    """Every product, hidden ones included."""
    return product_service.all_products(db)


@router.put("/products/{product_id}", response_model=ProductOut)
def edit_product(product_id: int, payload: ProductEdit, db: Session = Depends(get_db)):
    return product_service.edit_product(db, product_id, payload)


@router.get("/messages", response_model=list[MessageOut])
def list_messages(db: Session = Depends(get_db)):
    return db.scalars(select(Message).order_by(Message.id.desc()).limit(100)).all()
