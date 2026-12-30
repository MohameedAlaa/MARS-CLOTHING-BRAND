from datetime import datetime
from typing import Annotated

from pydantic import BaseModel

from app.schemas.common import Email, Name, Out, text


class MessageIn(BaseModel):
    name: Name
    email: Email
    body: Annotated[str, text(10, 2000)]


class MessageOut(Out):
    id: int
    name: str
    email: str
    body: str
    created_at: datetime
