<img src="./docs/banner.svg" alt="The word MARS, filled with moving fashion photos from the store" width="100%" />

# MARS Clothing Brand

An online clothing store: browse men's and women's clothes, build a whole outfit layer by layer, order without an account and pay on delivery. The owner manages orders, prices and stock from the same site.

| Home | Outfit builder |
| :---: | :---: |
| <img src="docs/screenshots/home.jpg" alt="Home page with three people in long coats on a desert hill" width="440" /> | <img src="docs/screenshots/outfit.jpg" alt="Outfit builder with one piece per layer" width="440" /> |
| **Product** | **Prices and stock** |
| <img src="docs/screenshots/product.jpg" alt="Product page with photos and sizes" width="440" /> | <img src="docs/screenshots/stock.jpg" alt="Owner's page for prices and stock" width="440" /> |

## Features

- **Outfit builder**: pick one piece for each layer (base, middle, outer, bottoms), leave out what you don't need, let **Surprise me** choose, and add it all in one size.
- **Motion**: the home page opens through a planet drawn live with WebGL, and product photos travel from the list to their page. Everything holds still for people who ask their device for less motion.
- **Shopping**: filter by layer, sort by price, search, and a bag that is still there after closing the page.
- **Orders**: guest or signed-in checkout, cash on delivery, and tracking by order number and phone.
- **Stock**: counted per size. Two people cannot buy the last piece, and cancelling an order puts it back.
- **Store management**: move orders from placed to shipped to delivered, edit prices and stock, hide products, read contact messages.

## How it works

```mermaid
flowchart LR
    Site["React site<br/>Vercel"] -->|JSON + JWT| API["FastAPI<br/>Render"]
    API --> DB[("PostgreSQL<br/>Supabase")]
```

| Part | Built with |
| --- | --- |
| `frontend/` | React 18, Vite 8, React Router 7, Tailwind CSS 3 |
| `backend/app/` | FastAPI, SQLAlchemy 2, Pydantic 2, Alembic migrations in `backend/migrations/` |
| `backend/tests/` | pytest, on SQLite and PostgreSQL |

The `.html`, `.css` and `.js` files and `img/` in the top folder are the first version of the site, kept until the new one is live.

## Run it locally

You need Python 3.11 and Node.js 20.19 or newer.

Backend, on http://127.0.0.1:8000 (interactive API docs at `/docs`):

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: .\venv\Scripts\Activate.ps1
pip install -r requirements-dev.txt
cp .env.example .env
uvicorn app.main:app --reload
```

The first start makes a SQLite database with the products in it. To manage the store, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `.env` and restart.

Frontend, on http://localhost:5173, in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

## Test

```bash
cd backend && ruff check . && python -m pytest -q
cd frontend && npm run lint && npm run build
```

To put it online, follow [DEPLOY.md](DEPLOY.md).
