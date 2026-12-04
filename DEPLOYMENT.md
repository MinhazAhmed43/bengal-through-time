# Public Deployment Guide — Bengal Through Time

## Step 1: Deploy Backend on Render
1. Push the repository to GitHub (`https://github.com/MinhazAhmed43/bengal-through-time`).
2. Log in to [Render](https://render.com) -> **New +** -> **Web Service** -> Connect your GitHub repo.
3. Configure settings:
   - **Root Directory:** `backend`
   - **Runtime:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
4. Add Environment Variables:
   - `ALLOWED_ORIGINS`: `https://your-frontend-domain.vercel.app`
   - `AI_API_KEY`: *(Optional — leave blank to use built-in Grounded RAG Engine)*
5. Verify deployment at `https://your-backend.onrender.com/api/health`.

## Step 2: Deploy Frontend on Vercel
1. Log in to [Vercel](https://vercel.com) -> **Add New Project** -> Import `bengal-through-time`.
2. Configure settings:
   - **Root Directory:** `frontend`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add Environment Variable:
   - `VITE_API_BASE_URL`: `https://your-backend.onrender.com`
4. Deploy and verify all map layers, modals, search, and API connectivity on the live URL.