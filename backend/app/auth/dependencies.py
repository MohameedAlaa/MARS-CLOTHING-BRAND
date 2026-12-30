from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.core.rate_limit import RateLimiter
from app.core.security import user_from_token
from app.database.session import get_db
from app.models import User

bearer_scheme = HTTPBearer(auto_error=False)


def client_ip(request: Request) -> str:
    return request.client.host if request.client else "unknown"


def limit(limiter: RateLimiter):
    """Dependency that counts the request against its sender's address."""

    def check(request: Request) -> None:
        limiter.hit(client_ip(request))

    return Depends(check)


def get_optional_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    db: Session = Depends(get_db),
) -> User | None:
    """The signed-in user, or None for a guest.

    A token that no longer works is refused rather than treated as a guest, so
    the site renews it and the order still lands in the shopper's account.
    """
    if credentials is None:
        return None
    user = user_from_token(db, credentials.credentials, "access")
    if user is None:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED,
            "Sign in again to continue.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user


def get_current_user(user: User | None = Depends(get_optional_user)) -> User:
    """The authenticated user, or 401."""
    if user is None:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED,
            "Sign in to continue.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user


def require_admin(user: User = Depends(get_current_user)) -> User:
    if not user.is_admin:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "This page is for store staff.")
    return user
