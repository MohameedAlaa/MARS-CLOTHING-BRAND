from sqlalchemy import JSON, CheckConstraint, ForeignKey, String, Text, UniqueConstraint, true
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.session import Base


class Product(Base):
    __tablename__ = "products"
    __table_args__ = (CheckConstraint("price > 0", name="price_positive"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    slug: Mapped[str] = mapped_column(String(120), unique=True)
    name: Mapped[str] = mapped_column(String(120))
    department: Mapped[str] = mapped_column(String(10), index=True)  # men, women
    layer: Mapped[str] = mapped_column(String(10), index=True)  # base, mid, outer, bottoms, dress
    color: Mapped[str] = mapped_column(String(40))
    description: Mapped[str] = mapped_column(Text)
    price: Mapped[int]  # whole Egyptian pounds
    images: Mapped[list[str]] = mapped_column(JSON)
    active: Mapped[bool] = mapped_column(default=True, server_default=true())

    variants: Mapped[list["Variant"]] = relationship(
        back_populates="product", order_by="Variant.id", cascade="all, delete-orphan"
    )


class Variant(Base):
    """One size of a product, with its own stock."""

    __tablename__ = "variants"
    __table_args__ = (
        UniqueConstraint("product_id", "size"),
        CheckConstraint("stock >= 0", name="stock_not_negative"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    product_id: Mapped[int] = mapped_column(ForeignKey("products.id", ondelete="CASCADE"))
    size: Mapped[str] = mapped_column(String(8))
    stock: Mapped[int]

    product: Mapped[Product] = relationship(back_populates="variants")
