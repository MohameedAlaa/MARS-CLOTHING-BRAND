"""Test setup. Uses SQLite by default; set TEST_DATABASE_URL to run the same
tests against Postgres, where the schema is created by the real migrations."""

import os
import tempfile

os.environ.update(
    DEBUG="true",
    SECRET_KEY="test-secret-key-that-is-long-enough-for-hs256",
    DATABASE_URL=os.environ.get("TEST_DATABASE_URL") or f"sqlite:///{tempfile.mkdtemp()}/test.db",
    CORS_ORIGINS="https://mars.example,http://localhost:5173",
    ADMIN_EMAIL="",
)

import pytest  # noqa: E402
from alembic import command  # noqa: E402
from alembic.config import Config  # noqa: E402
from fastapi.testclient import TestClient  # noqa: E402

from app.api.v1 import auth, messages, orders  # noqa: E402
from app.database.session import Base, SessionLocal, engine  # noqa: E402
from app.main import app  # noqa: E402
from app.services.catalogue import seed_catalogue  # noqa: E402


@pytest.fixture(scope="session")
def running_app():
    if engine.dialect.name == "postgresql":
        command.upgrade(Config("alembic.ini"), "head")
    with TestClient(app):
        yield app


@pytest.fixture
def client(running_app):
    """A new visitor to a store that has just opened."""
    with engine.begin() as connection:
        for table in reversed(Base.metadata.sorted_tables):
            connection.execute(table.delete())
    with SessionLocal() as db:
        seed_catalogue(db)
    for limiter in (
        auth.ip_limiter,
        auth.failed_login_limiter,
        orders.order_limiter,
        orders.lookup_limiter,
        messages.message_limiter,
    ):
        limiter.reset()
    return TestClient(running_app)
