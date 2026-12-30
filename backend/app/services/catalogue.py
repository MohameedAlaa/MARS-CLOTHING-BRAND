"""The opening catalogue. Runs once, on an empty database."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models import Product, Variant

SIZES = ("S", "M", "L", "XL")
OPENING_STOCK = 10

# photo id, photos, department, layer, name, color, price, description
CATALOGUE = [
    ("m1", 6, "men", "base", "Fine-knit roll-neck jumper", "Black", 1499,
     "A thin roll-neck in a close fine knit. Slim enough to sit under a jacket, "
     "with ribbing at the cuffs and hem."),
    ("m2", 5, "men", "mid", "Fine-knit crew-neck jumper", "Beige", 1499,
     "A plain crew-neck in a soft fine knit with a straight body. "
     "Wear it on its own or tie it over the shoulders."),
    ("m3", 7, "men", "base", "Fine-knit roll-neck jumper", "Navy", 1499,
     "The same slim roll-neck in deep navy, for tailored trousers and a long coat."),
    ("m4", 5, "men", "mid", "Zip-through knitted jacket", "Camel", 1499,
     "A full-zip knit with a stand-up collar. Zip it to the chin, or leave it open over a T-shirt."),
    ("m5", 1, "men", "mid", "Half-zip sweatshirt", "Bottle green", 2190,
     "A boxy half-zip with script embroidery across the chest and a ribbed hem."),
    ("m6", 1, "men", "bottoms", "Patch cargo trousers", "Ecru", 2990,
     "Loose, straight trousers with sand-coloured knee patches and two cargo pockets."),
    ("m7", 1, "men", "mid", "Zip hoodie", "Black", 2190,
     "A cropped, boxy hoodie with a full zip, a drawstring hood and two front pockets."),
    ("m8", 1, "men", "outer", "Faux leather jacket", "Black", 3990,
     "A roomy faux leather jacket with a shirt collar, a zip front and gathered cuffs."),
    ("w1", 5, "women", "bottoms", "Wide twill trousers", "Brown", 1300,
     "High-waisted trousers with a wide, full-length leg and pressed pleats at the front."),
    ("w2", 1, "women", "outer", "Checked button jacket", "Black and white", 1499,
     "A short checked jacket with a small collar, five buttons and two flap pockets."),
    ("w3", 1, "women", "bottoms", "Wide-leg jeans", "Washed grey", 1499,
     "Low, loose jeans in washed grey with panel seams down the leg."),
    ("w4", 1, "women", "outer", "Collarless textured jacket", "Charcoal", 1499,
     "A short, round-neck jacket in a textured weave with four pockets and metal buttons."),
    ("w5", 1, "women", "dress", "Long-sleeve mini dress", "Green print", 2190,
     "A printed mini dress with long, full sleeves and a loose skirt."),
    ("w6", 1, "women", "outer", "Checked overshirt", "Black and cream", 2990,
     "A long, heavy overshirt in a large check, with two chest pockets."),
    ("w7", 1, "women", "base", "Satin cowl-neck top", "Black", 2190,
     "A satin top with thin straps and a draped neck, made to go under a blazer."),
    ("w8", 1, "women", "mid", "Oversized crew-neck sweatshirt", "Chocolate", 3990,
     "A heavy sweatshirt with dropped shoulders and wide sleeves."),
]  # fmt: skip


def seed_catalogue(db: Session) -> None:
    if db.scalar(select(Product.id).limit(1)) is not None:
        return
    for photo, count, department, layer, name, color, price, description in CATALOGUE:
        slug = f"{department}-{name}-{color}".lower().replace(" ", "-")
        db.add(
            Product(
                slug=slug,
                name=name,
                department=department,
                layer=layer,
                color=color,
                description=description,
                price=price,
                images=[f"/img/products/{photo}-{n}.webp" for n in range(1, count + 1)],
                variants=[Variant(size=size, stock=OPENING_STOCK) for size in SIZES],
            )
        )
    db.commit()
