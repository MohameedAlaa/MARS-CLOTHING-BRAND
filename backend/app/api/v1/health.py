from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.database.session import get_db

router = APIRouter()


@router.get("/health")
def health_check():
    """Liveness: the process is up. Used by Render."""
    return {"status": "healthy", "service": "MARS"}


@router.get("/health/ready")
def readiness_check(db: Session = Depends(get_db)):
    """Readiness: the database answers."""
    try:
        db.execute(text("SELECT 1"))
    except SQLAlchemyError:
        raise HTTPException(503, "Database unreachable") from None
    return {"status": "ready"}
