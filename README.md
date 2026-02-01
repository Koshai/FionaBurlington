# Fiona Burlington

A lifestyle brand e-commerce site inspired by [Hobbs](https://www.hobbs.com/us/), built with a modular stack for easy maintenance.

## Stack

- **Frontend:** React 19 + Vite 7, Tailwind CSS 4, React Router 7, Stripe.js
- **Backend:** Flask 3, Python 3
- **Data & Auth:** Supabase
- **Payments:** Stripe (Checkout)

## Project structure

```
FionaBurlington/
├── frontend/                 # React + Vite + Tailwind
│   ├── src/
│   │   ├── components/       # Reusable UI (layout/, product/, ui/)
│   │   ├── context/         # CartContext
│   │   ├── lib/             # config
│   │   ├── pages/          # Route pages
│   │   ├── services/       # API (api, products, checkout)
│   │   └── App.jsx, main.jsx, index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── backend/                  # Flask API
│   ├── app/
│   │   ├── config.py
│   │   ├── routes/          # products, checkout, orders, stripe_webhooks
│   │   └── services/        # supabase_client, stripe_service
│   ├── run.py
│   └── requirements.txt
├── .env.example
└── README.md
```

## Quick start

### 1. Backend

```bash
cd backend
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
# source venv/bin/activate
pip install -r requirements.txt
cp ../.env.example .env
# Edit .env with your Supabase and Stripe keys (optional for local mock data)
python run.py
```

Backend runs at **http://127.0.0.1:5000**.

### 2. Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local: VITE_API_BASE=/api, VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
npm run dev
```

Frontend runs at **http://localhost:5173**. Vite proxies `/api` to the Flask backend.

### 3. Optional: Supabase

- Create a project at [supabase.com](https://supabase.com).
- Add a `products` table (e.g. `id`, `slug`, `name`, `description`, `price`, `sale_price`, `category`, `image_url`, `featured`).
- Add an `orders` table if you want to persist orders (e.g. after Stripe webhook).
- Set `SUPABASE_URL` and `SUPABASE_SERVICE_KEY` in backend `.env`.

Without Supabase, the backend serves **mock products** so you can develop the UI and flow.

### 4. Stripe

- Create a Stripe account and get **Secret** and **Publishable** keys from [dashboard.stripe.com/apikeys](https://dashboard.stripe.com/apikeys).
- Set `STRIPE_SECRET_KEY` and `STRIPE_PUBLISHABLE_KEY` in backend `.env`, and `VITE_STRIPE_PUBLISHABLE_KEY` in frontend `.env.local`.
- For local webhooks: install Stripe CLI and forward events to `http://127.0.0.1:5000/api/webhooks/stripe`, then set `STRIPE_WEBHOOK_SECRET` in backend `.env`.

## Main features

- **Home:** Hero, promo strip, “Well Dressed” product grid (featured), brand statement.
- **Shop:** Category filter, product grid; sale route reuses Shop with sale context.
- **Product:** Detail page with add-to-bag and quantity.
- **Cart:** Bag page with quantity update and remove; summary and link to checkout.
- **Checkout:** Email + order summary; “Proceed to payment” creates a Stripe Checkout session and redirects to Stripe.
- **Success:** Thank-you page after payment; cart is cleared.

Modularity: components (layout, product, ui), context (cart), services (api, products, checkout), and Flask blueprints + services are split so you can extend or replace parts (e.g. auth via Supabase, more routes, webhooks) without touching the rest.

## License

Private / use as you like.
