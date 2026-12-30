from fastapi import APIRouter

from app.api.v1 import admin, auth, health, messages, orders, products

router = APIRouter(prefix="/api/v1")

router.include_router(health.router, tags=["health"])
router.include_router(auth.router, prefix="/auth", tags=["auth"])
router.include_router(products.router, prefix="/products", tags=["products"])
router.include_router(orders.router, prefix="/orders", tags=["orders"])
router.include_router(messages.router, prefix="/messages", tags=["messages"])
router.include_router(admin.router, prefix="/admin", tags=["admin"])
