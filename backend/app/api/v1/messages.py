from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.auth.dependencies import limit
from app.core.rate_limit import RateLimiter
from app.database.session import get_db
from app.models import Message
from app.schemas.message import MessageIn

router = APIRouter()

message_limiter = RateLimiter(5, 600, "Too many messages from here. Wait a few minutes.")


@router.post("", status_code=status.HTTP_201_CREATED, dependencies=[limit(message_limiter)])
def send_message(payload: MessageIn, db: Session = Depends(get_db)):
    db.add(Message(**payload.model_dump()))
    db.commit()
    return {"sent": True}
