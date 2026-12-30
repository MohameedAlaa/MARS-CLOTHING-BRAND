from datetime import datetime
from typing import Annotated, Literal

from pydantic import UUID4, BaseModel, Field

from app.schemas.common import Name, Out, Phone, Status, text

GOVERNORATES = (
    "Alexandria", "Aswan", "Asyut", "Beheira", "Beni Suef", "Cairo", "Dakahlia", "Damietta",
    "Faiyum", "Gharbia", "Giza", "Ismailia", "Kafr El Sheikh", "Luxor", "Matrouh", "Minya",
    "Monufia", "New Valley", "North Sinai", "Port Said", "Qalyubia", "Qena", "Red Sea",
    "Sharqia", "Sohag", "South Sinai", "Suez",
)  # fmt: skip


class LineIn(BaseModel):
    variant_id: int
    quantity: int = Field(ge=1, le=10)


class OrderIn(BaseModel):
    request_id: UUID4
    name: Name
    phone: Phone
    governorate: Literal[GOVERNORATES]  # type: ignore[valid-type]
    address: Annotated[str, text(8, 300)]
    note: Annotated[str, text(0, 300)] = ""
    # What the shopper saw. The server works out its own total and refuses if they differ.
    expected_total: int
    items: list[LineIn] = Field(min_length=1, max_length=30)


class OrderLookup(BaseModel):
    number: Annotated[str, text(4, 12)]
    phone: Phone


class OrderItemOut(Out):
    name: str
    size: str
    image: str
    price: int
    quantity: int


class OrderOut(Out):
    number: str
    status: Status
    name: str
    phone: str
    governorate: str
    address: str
    note: str
    total: int
    created_at: datetime
    items: list[OrderItemOut]


class StatusIn(BaseModel):
    status: Status
