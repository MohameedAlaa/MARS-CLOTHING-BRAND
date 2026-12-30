from typing import Literal

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.common import Department, Layer
from app.schemas.product import ProductOut
from app.services import product_service

router = APIRouter()


@router.get("", response_model=list[ProductOut])
def list_products(
    department: Department | None = None,
    layer: Layer | None = None,
    q: str = "",
    sort: Literal["featured", "price-low", "price-high"] = "featured",
    db: Session = Depends(get_db),
):
    return product_service.list_products(db, department, layer, q, sort)


@router.get("/{slug}", response_model=ProductOut)
def get_product(slug: str, db: Session = Depends(get_db)):
    return product_service.get_product(db, slug)
