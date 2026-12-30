<img src="./docs/banner.svg" alt="The word MARS, filled with moving fashion photos from the store" width="100%" />

# MARS

An online clothing store with a React front end, a FastAPI back end and a PostgreSQL database.

## What it does

- **Build an outfit:** choose a base, a middle and an outer layer and trousers, see the total, and add everything to the bag at once.
- **Shop:** men's and women's pages with filters by layer, sorting, search, photo galleries and stock per size.
- **Order:** cash on delivery, with or without an account. The server checks prices and stock again, so two people cannot buy the last piece, and pressing the button twice makes one order.
- **Track:** an order number and phone number are enough. Signed-in shoppers see all their orders.
- **Manage the store:** the owner moves orders along, edits prices and stock, hides products and reads messages. Cancelling an order puts its pieces back in stock.

There is no card payment, Google sign-in or email sending.

## Built with

| Part | Used | Hosted on |
| --- | --- | --- |
| `frontend/` | React 18, Vite, Tailwind CSS, React Router | Vercel |
| `backend/` | FastAPI, SQLAlchemy 2, Alembic, JWT | Render |
| Database | PostgreSQL (SQLite in development) | Supabase |

To put it online, follow [DEPLOY.md](DEPLOY.md).

## Run it

You need Python 3.11 and Node.js 20.19 or newer. In one terminal:

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements-dev.txt
cp .env.example .env
uvicorn app.main:app --reload
```

In another:

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). To manage the store, set `ADMIN_EMAIL` and `ADMIN_PASSWORD` in `backend/.env`, restart the API and sign in with them.

## Tests

```bash
cd backend && pytest
```

They use SQLite. Set `TEST_DATABASE_URL` to an empty PostgreSQL database to run the same tests there. CI runs both.

## The first version

The original site, in plain HTML, CSS and JavaScript, is still in the root folder: open `index.html`.

## License

MIT License
