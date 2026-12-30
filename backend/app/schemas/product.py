from typing import Annotated

from pydantic import BaseModel, Field

from app.schemas.common import Department, Layer, Out


class VariantOut(Out):
    id: int
    size: str
    stock: int


class ProductOut(Out):
    id: int
    slug: str
    name: str
    department: Department
    layer: Layer
    color: str
    description: str
    price: int
    images: list[str]
    active: bool
    variants: list[VariantOut]


class ProductEdit(BaseModel):
    price: int = Field(ge=1, le=1_000_000)
    active: bool
    stock: dict[int, Annotated[int, Field(ge=0, le=10_000)]]  # variant id to stock
