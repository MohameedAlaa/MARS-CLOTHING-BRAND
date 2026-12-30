from fastapi import HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.security import (
    create_access_token,
    create_refresh_token,
    hash_password,
    user_from_token,
    verify_password,
)
from app.models import User
from app.schemas.user import Register, Token


def find_user(db: Session, email: str) -> User | None:
    return db.scalar(select(User).where(User.email == email))


def create_tokens(user: User) -> Token:
    return Token(access_token=create_access_token(user), refresh_token=create_refresh_token(user))


def create_user(db: Session, data: Register) -> User:
    user = User(name=data.name, email=data.email, hashed_password=hash_password(data.password))
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status.HTTP_409_CONFLICT, "That email already has an account. Sign in instead."
        ) from None
    return user


def authenticate(db: Session, email: str, password: str) -> User:
    user = find_user(db, email)
    if not verify_password(password, user.hashed_password if user else None):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Email or password is wrong.")
    return user


def refresh_tokens(db: Session, token: str) -> Token:
    user = user_from_token(db, token, "refresh")
    if user is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Sign in again.")
    return create_tokens(user)


def ensure_owner(db: Session) -> None:
    """Make the account named in ADMIN_EMAIL, or take it over if a shopper registered it."""
    settings = get_settings()
    if not settings.ADMIN_EMAIL:
        return
    user = find_user(db, settings.ADMIN_EMAIL)
    if user is not None and user.is_admin:
        return
    if user is None:
        user = User(name="Store owner", email=settings.ADMIN_EMAIL)
        db.add(user)
    user.hashed_password = hash_password(settings.ADMIN_PASSWORD)
    user.is_admin = True
    db.commit()
