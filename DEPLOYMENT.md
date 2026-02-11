# Hosting Fiona Burlington (Client Demo)

Deploy the **React (Vite)** frontend and **Flask** backend so the client can view the site online. Recommended: **Vercel** (frontend) + **Render** (backend). Both have free tiers.

---

## 1. Deploy the backend (Flask) first

You need the backend URL before configuring the frontend.

### Option A: Render (recommended)

1. Go to [render.com](https://render.com) and sign up (GitHub login is easiest).
2. **New → Web Service**.
3. Connect your GitHub repo (push your code first and add the remote).
4. **Settings:**
   - **Name:** `fiona-burlington-api` (or any name).
   - **Region:** choose closest to client.
   - **Branch:** `master` (or your main branch).
   - **Runtime:** Python 3.
   - **Root directory:** `backend` (so paths below are relative to `backend/`).
   - **Build command:** `pip install -r requirements.txt`
   - **Start command:** `gunicorn -w 1 -b 0.0.0.0:$PORT run:app`

5. **Environment variables** (Environment tab):
   - `FLASK_ENV` = `production`
   - `FRONTEND_URL` = `https://YOUR-FRONTEND-URL.vercel.app` (you’ll set this after deploying the frontend; you can add it later and redeploy).
   - Optionally: `SECRET_KEY`, Stripe/Supabase keys when you have them.

6. Click **Create Web Service**. Wait for the first deploy.

7. Copy your backend URL, e.g. `https://fiona-burlington-api.onrender.com`. No trailing slash.

---

### Option B: Railway

1. Go to [railway.app](https://railway.app) and sign up (GitHub).
2. **New Project → Deploy from GitHub** → select your repo.
3. **Settings:**
   - **Root directory:** `backend`
   - **Build command:** `pip install -r requirements.txt`
   - **Start command:** `gunicorn -w 1 -b 0.0.0.0:$PORT run:app`

4. **Variables:** Add `FRONTEND_URL` = your frontend URL (after you deploy it).

5. **Settings → Networking → Generate domain.** Copy the URL (e.g. `https://xxx.up.railway.app`).

---

## 2. Deploy the frontend (React / Vite)

### Option A: Vercel (recommended)

1. Go to [vercel.com](https://vercel.com) and sign up (GitHub).
2. **Add New → Project** → import your GitHub repo.
3. **Configure:**
   - **Framework Preset:** Vite.
   - **Root Directory:** `frontend` (important).
   - **Build Command:** `npm run build` (default).
   - **Output Directory:** `dist` (default).

4. **Environment variables:**
   - `VITE_API_BASE` = `https://YOUR-BACKEND-URL/api`  
     Example: `https://fiona-burlington-api.onrender.com/api`  
     No trailing slash; the app will call `{VITE_API_BASE}/products`, etc.
   - Optional: `VITE_STRIPE_PUBLISHABLE_KEY` when you use Stripe.

5. **Deploy.** Vercel gives you a URL like `https://fiona-burlington-xxx.vercel.app`.

6. **Then:** In Render (or Railway), set **FRONTEND_URL** to that Vercel URL (and redeploy the backend if needed) so CORS allows the frontend.

---

### Option B: Netlify

1. Go to [netlify.com](https://netlify.com) and sign up (GitHub).
2. **Add new site → Import from Git** → select repo.
3. **Build settings:**
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`

4. **Environment variables:**  
   - `VITE_API_BASE` = `https://YOUR-BACKEND-URL/api`

5. **Deploy.** You’ll get a URL like `https://xxx.netlify.app`. Use it as **FRONTEND_URL** in the backend.

---

## 3. Checklist for client demo

| Step | Action |
|------|--------|
| 1 | Push code to GitHub and connect repo to Render + Vercel (or Netlify). |
| 2 | Deploy **backend** on Render (or Railway). Copy backend URL. |
| 3 | Deploy **frontend** on Vercel (or Netlify). Set `VITE_API_BASE` = `https://<backend-url>/api`. |
| 4 | In backend dashboard, set **FRONTEND_URL** = your frontend URL (e.g. `https://xxx.vercel.app`). Redeploy backend. |
| 5 | Open frontend URL in browser; products and nav should load from the API. |

---

## 4. Optional: custom domain

- **Vercel / Netlify:** Add your domain in the dashboard (e.g. `www.fionaburlington.com`).
- **Render / Railway:** You can keep the default `*.onrender.com` / `*.railway.app` URL for the API, or add a custom domain in their settings.
- After adding a custom frontend domain, set **FRONTEND_URL** to that domain (with `https://`) and redeploy the backend.

---

## 5. Troubleshooting

- **CORS errors:** Ensure **FRONTEND_URL** on the backend exactly matches the frontend origin (e.g. `https://your-app.vercel.app`), no trailing slash. You can set multiple origins as comma-separated: `https://app1.vercel.app,https://app2.vercel.app`.
- **API 404:** Frontend must call the backend at `https://<backend-url>/api/...`. Check **VITE_API_BASE** = `https://<backend-url>/api`.
- **Render free tier:** Service may sleep after inactivity; first request can take 30–60 seconds. For a smoother demo, consider the paid tier or Railway’s free tier.
