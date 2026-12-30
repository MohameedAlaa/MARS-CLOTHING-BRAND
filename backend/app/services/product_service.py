from fastapi import HTTPException, status
from sqlalchemy import or_, select
from sqlalchemy.orm import Session, selectinload

from app.models import Product
from app.schemas.product import ProductEdit

SORTS = {"price-low": Product.price, "price-high": Product.price.desc()}


def list_products(
    db: Session, department: str | None, layer: str | None, search: str, sort: str
) -> list[Product]:
    query = select(Product).options(selectinload(Product.variants)).where(Product.active)
    if department:
        query = query.where(Product.department == department)
    if layer:
        query = query.where(Product.layer == layer)
    for word in search.split()[:6]:
        columns = (Product.name, Product.color, Product.description)
        query = query.where(or_(*(c.icontains(word, autoescape=True) for c in columns)))
    if sort in SORTS:
        query = query.order_by(SORTS[sort])
    return list(db.scalars(query.order_by(Product.id)))


def get_product(db: Session, slug: str) -> Product:
    product = db.scalar(select(Product).where(Product.slug == slug, Product.active))
    if product is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "This product is not in the store.")
    return product


def all_products(db: Session) -> list[Product]:
    return list(
        db.scalars(select(Product).options(selectinload(Product.variants)).order_by(Product.id))
    )


def edit_product(db: Session, product_id: int, data: ProductEdit) -> Product:
    product = db.get(Product, product_id)
    if product is None:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "This product does not exist.")
    product.price, product.active = data.price, data.active
    for variant in product.variants:
        if variant.id in data.stock:
            variant.stock = data.stock[variant.id]
    db.commit()
    return product
