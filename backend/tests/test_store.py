import uuid
from concurrent.futures import ThreadPoolExecutor

import pytest

from app.core.config import get_settings
from app.database.session import SessionLocal
from app.models import User
from app.services.user_service import ensure_owner


def first(client, **params):
    return client.get("/api/v1/products", params=params).json()[0]


def order_for(product, quantity=1, **changes):
    return {
        "request_id": str(uuid.uuid4()), "name": "Mona Adel", "phone": "+20 101 234 5678",
        "governorate": "Giza", "address": "12 Example Street, Dokki",
        "expected_total": product["price"] * quantity,
        "items": [{"variant_id": product["variants"][0]["id"], "quantity": quantity}],
    } | changes  # fmt: skip


def stock(client, product):
    return client.get(f"/api/v1/products/{product['slug']}").json()["variants"][0]["stock"]


def register(client, email="mona@example.com"):
    """Create an account and use its token from here on."""
    data = {"name": "Mona", "email": email, "password": "long enough"}
    answer = client.post("/api/v1/auth/register", json=data)
    if answer.status_code == 201:
        client.headers["Authorization"] = f"Bearer {answer.json()['access_token']}"
    return answer


def make_admin(client):
    register(client, "staff@example.com")
    with SessionLocal() as db:
        db.query(User).filter_by(email="staff@example.com").one().is_admin = True
        db.commit()


def test_catalogue_filters_search_and_sort(client):
    assert len(client.get("/api/v1/products").json()) == 16
    outer = client.get("/api/v1/products", params={"department": "women", "layer": "outer"}).json()
    assert {p["layer"] for p in outer} == {"outer"} and len(outer) == 3
    found = client.get("/api/v1/products", params={"q": "navy roll-neck"}).json()
    assert [p["color"] for p in found] == ["Navy"]
    assert client.get("/api/v1/products", params={"q": "100%"}).json() == []
    prices = [p["price"] for p in client.get("/api/v1/products?sort=price-low").json()]
    assert prices == sorted(prices)
    assert client.get("/api/v1/products/nothing").status_code == 404


def test_order_takes_stock_and_is_found_by_phone(client):
    product = first(client)
    made = client.post("/api/v1/orders", json=order_for(product, 2))
    assert made.status_code == 201
    order = made.json()
    assert order["total"] == product["price"] * 2 and order["phone"] == "01012345678"
    assert stock(client, product) == 8
    look = {"number": order["number"].lower(), "phone": "01012345678"}
    assert client.post("/api/v1/orders/lookup", json=look).json()["number"] == order["number"]
    look["phone"] = "01012345679"
    assert client.post("/api/v1/orders/lookup", json=look).status_code == 404


def test_same_checkout_twice_is_one_order(client):
    product = first(client)
    data = order_for(product)
    numbers = {client.post("/api/v1/orders", json=data).json()["number"] for _ in range(2)}
    assert len(numbers) == 1 and stock(client, product) == 9


def test_refuses_wrong_total_and_too_many(client):
    product = first(client)
    wrong = order_for(product, expected_total=1)
    assert client.post("/api/v1/orders", json=wrong).status_code == 409
    double = order_for(product, 6)
    double["items"] *= 2
    double["expected_total"] *= 2
    refused = client.post("/api/v1/orders", json=double)
    assert refused.status_code == 409 and "only 10 left" in refused.json()["detail"]
    assert stock(client, product) == 10


def test_a_failed_order_gives_back_what_it_took(client):
    a, b = client.get("/api/v1/products").json()[:2]
    data = order_for(a)
    line = {"variant_id": b["variants"][0]["id"], "quantity": 10}
    data["items"] += [line, line]
    data["expected_total"] = a["price"] + b["price"] * 20
    assert client.post("/api/v1/orders", json=data).status_code == 409
    assert stock(client, a) == 10 and stock(client, b) == 10


def test_a_rush_never_oversells(client):
    product = first(client)
    with ThreadPoolExecutor(8) as pool:
        codes = list(
            pool.map(
                lambda _: client.post("/api/v1/orders", json=order_for(product, 1)).status_code,
                range(14),
            )
        )
    assert codes.count(201) == 10 and codes.count(409) == 4
    assert stock(client, product) == 0


@pytest.mark.parametrize("field,value", [
    ("phone", "0123"), ("governorate", "Mars"), ("address", "  x  "), ("items", []),
])  # fmt: skip
def test_names_the_field_that_is_wrong(client, field, value):
    answer = client.post("/api/v1/orders", json=order_for(first(client), **{field: value}))
    assert answer.status_code == 422 and answer.json()["detail"][0]["loc"][1] == field


def test_account_round_trip(client):
    assert client.get("/api/v1/auth/me").status_code == 401
    tokens = register(client).json()
    assert client.get("/api/v1/auth/me").json()["email"] == "mona@example.com"
    assert register(client, "MONA@example.com").status_code == 409
    client.post("/api/v1/orders", json=order_for(first(client)))
    assert len(client.get("/api/v1/orders").json()) == 1

    wrong = {"email": "mona@example.com", "password": "nope"}
    assert client.post("/api/v1/auth/login", json=wrong).status_code == 401
    right = {"email": "Mona@example.com", "password": "long enough"}
    assert client.post("/api/v1/auth/login", json=right).status_code == 200

    # Each token only does its own job.
    renew = {"refresh_token": tokens["access_token"]}
    assert client.post("/api/v1/auth/refresh", json=renew).status_code == 401
    renew = {"refresh_token": tokens["refresh_token"]}
    assert client.post("/api/v1/auth/refresh", json=renew).status_code == 200
    client.headers["Authorization"] = f"Bearer {tokens['refresh_token']}"
    assert client.get("/api/v1/orders").status_code == 401
    # An order with a dead token is refused, not quietly placed as a guest.
    assert client.post("/api/v1/orders", json=order_for(first(client))).status_code == 401


def test_one_shopper_cannot_see_anothers_orders(client):
    register(client)
    client.post("/api/v1/orders", json=order_for(first(client)))
    register(client, "other@example.com")
    assert client.get("/api/v1/orders").json() == []


def test_login_slows_down_guessing(client):
    guess = {"email": "mona@example.com", "password": "guess"}
    codes = [client.post("/api/v1/auth/login", json=guess).status_code for _ in range(11)]
    assert codes[:10] == [401] * 10 and codes[10] == 429


def test_staff_pages_are_for_staff(client):
    paths = ("orders", "products", "messages")
    assert {client.get(f"/api/v1/admin/{p}").status_code for p in paths} == {401}
    register(client)
    assert {client.get(f"/api/v1/admin/{p}").status_code for p in paths} == {403}


def test_staff_move_orders_and_cancelling_restocks_once(client):
    product = first(client)
    number = client.post("/api/v1/orders", json=order_for(product, 3)).json()["number"]
    make_admin(client)
    path = f"/api/v1/admin/orders/{number}/status"
    assert client.put(path, json={"status": "delivered"}).status_code == 409
    assert client.put(path, json={"status": "shipped"}).json()["status"] == "shipped"
    assert client.put(path, json={"status": "cancelled"}).status_code == 200
    assert client.put(path, json={"status": "cancelled"}).status_code == 409
    assert stock(client, product) == 10


def test_staff_edit_a_product_and_old_orders_keep_their_price(client):
    product = first(client)
    make_admin(client)
    client.post("/api/v1/orders", json=order_for(product))
    size = product["variants"][0]["id"]
    edit = {"price": 999, "active": False, "stock": {size: 4}}
    changed = client.put(f"/api/v1/admin/products/{product['id']}", json=edit).json()
    assert changed["price"] == 999 and changed["variants"][0]["stock"] == 4
    assert client.get(f"/api/v1/products/{product['slug']}").status_code == 404
    assert client.get("/api/v1/orders").json()[0]["total"] == product["price"]


def test_contact_message_reaches_staff(client):
    note = {"name": "Mona", "email": "mona@example.com", "body": "Do you ship to Aswan?"}
    assert client.post("/api/v1/messages", json=note).status_code == 201
    make_admin(client)
    assert client.get("/api/v1/admin/messages").json()[0]["body"] == note["body"]


def test_owner_account_is_made_and_promoted(client, monkeypatch):
    register(client, "owner@example.com")
    monkeypatch.setattr(get_settings(), "ADMIN_EMAIL", "owner@example.com")
    monkeypatch.setattr(get_settings(), "ADMIN_PASSWORD", "a long owner password")
    with SessionLocal() as db:
        ensure_owner(db)
    # Whoever registered the address first is out: the old token died with the old password.
    assert client.get("/api/v1/auth/me").status_code == 401
    data = {"email": "owner@example.com", "password": "a long owner password"}
    token = client.post("/api/v1/auth/login", json=data).json()["access_token"]
    client.headers["Authorization"] = f"Bearer {token}"
    assert client.get("/api/v1/admin/orders").status_code == 200


def test_health_and_cors(client):
    assert client.get("/api/v1/health/ready").json() == {"status": "ready"}
    site = {"Origin": "https://mars.example"}
    allowed = client.get("/api/v1/products", headers=site).headers
    assert allowed["access-control-allow-origin"] == "https://mars.example"
    other = client.get("/api/v1/products", headers={"Origin": "https://evil.example"}).headers
    assert "access-control-allow-origin" not in other
