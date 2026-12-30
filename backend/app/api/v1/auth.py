from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user, limit
from app.core.rate_limit import RateLimiter
from app.database.session import get_db
from app.models import User
from app.schemas.user import Login, RefreshRequest, Register, Token, UserOut
from app.services import user_service

router = APIRouter()

ip_limiter = RateLimiter(30, 60, "Too many attempts. Wait a minute, then try again.")
failed_login_limiter = RateLimiter(
    10, 300, "Too many wrong passwords. Wait a few minutes, then try again."
)


@router.post(
    "/register",
    response_model=Token,
    status_code=status.HTTP_201_CREATED,
    dependencies=[limit(ip_limiter)],
)
def register(payload: Register, db: Session = Depends(get_db)):
    return user_service.create_tokens(user_service.create_user(db, payload))


@router.post("/login", response_model=Token, dependencies=[limit(ip_limiter)])
def login(payload: Login, db: Session = Depends(get_db)):
    failed_login_limiter.check(payload.email)
    try:
        user = user_service.authenticate(db, payload.email, payload.password)
    except HTTPException:
        failed_login_limiter.record(payload.email)
        raise
    return user_service.create_tokens(user)


@router.post("/refresh", response_model=Token, dependencies=[limit(ip_limiter)])
def refresh(payload: RefreshRequest, db: Session = Depends(get_db)):
    """Exchange a refresh token for a new token pair."""
    return user_service.refresh_tokens(db, payload.refresh_token)


@router.get("/me", response_model=UserOut)
def get_me(user: User = Depends(get_current_user)):
    return user
