# Hendrina Alliance Church — Supabase & Render Setup Guide

This website runs in **two modes automatically**:
- **Local Demo mode** (default on GitHub Pages when no env vars are set) — uses browser `localStorage`.
- **Supabase Live mode** (on Render when `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set) — real Postgres database, Row Level Security (RLS), Supabase Auth RBAC login on `/admin`, and Supabase Storage uploads (`church-media` bucket).

Both Supabase and Render work on their **Free (`$0/month`) tiers** using the church's own Gmail account.

---

## Step 1: Create the Church's Free Supabase Project
1. Sign up / sign in at [supabase.com](https://supabase.com) using the church's dedicated Gmail account.
2. Click **New project**.
3. Set:
   - **Name:** `hendrina-alliance-church`
   - **Region:** `West EU (London)` or `Central EU (Frankfurt)` *(lowest latency to South Africa)*
   - **Database Password:** generate a strong password and store it safely.
4. Wait ~1–2 minutes until the project shows **Healthy**.

---

## Step 2: Run the Database Schema & Seed Data
In the left sidebar, open **SQL Editor → New query**:

1. **Create tables, RLS policies, RPC functions, and storage bucket:**
   - Copy the full contents of [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql).
   - Paste into SQL Editor and click **Run**.
2. **Load initial church content (including all 70 events on the 2027 Calendar):**
   - Open a new query.
   - Copy the full contents of [`supabase/seed.sql`](supabase/seed.sql).
   - Paste into SQL Editor and click **Run**.
   *(Safe to re-run — uses `ON CONFLICT DO NOTHING`.)*

---

## Step 3: Create the First Super Admin Login
1. Go to **Authentication → Users → Add user → Create new user**.
2. Enter the church admin's **Email** and a strong **Password**.
3. Toggle **Auto Confirm User** **ON**, then click **Create user**.
4. Open **SQL Editor → New query** and run (replacing email & name with yours):
   ```sql
   insert into public.admin_profiles (id, email, name, role, title, status)
   values (
     'usr-owner',
     'your-church-admin@gmail.com',
     'Prophet Mfundo Masuku',
     'super_admin',
     'Senior Pastor / Super Admin',
     'active'
   )
   on conflict (email) do nothing;
   ```
5. To invite additional leaders later:
   - Add their email & role inside **`/admin` → Roles & Users**.
   - Create their login under **Supabase → Authentication → Users → Add user** with the exact same email. On first sign-in, `claim_admin_profile()` links their account automatically.

---

## Step 4: Copy Your Supabase Keys
Go to **Project Settings → API** and copy:
- **Project URL** (`https://xxxxxxxxxxxx.supabase.co`)
- **Anon / Publishable Key** (`eyJ...` or `sb_publishable_...`)

*(Never expose the `service_role` / secret key in the frontend.)*

---

## Step 5: Deploy as a Render Web Service (Path A)
1. In [dashboard.render.com](https://dashboard.render.com) (using the church's Gmail), click **`+ New` → Web Service**.
2. Connect **`Brownkings/hendrina-alliance-church`** and configure:
   | Field | Value |
   |---|---|
   | **Name** | `hendrina-alliance-church` |
   | **Language** | `Node` |
   | **Branch** | `main` |
   | **Root Directory** | *(leave blank)* |
   | **Build Command** | `npm install && npm run build` |
   | **Start Command** | `npm start` |
   | **Health Check Path** | `/health` *(under Advanced)* |
3. Under **Environment Variables**, add:
   - `VITE_SUPABASE_URL` = *(your Supabase Project URL)*
   - `VITE_SUPABASE_ANON_KEY` = *(your Supabase Anon/Publishable Key)*
   - `SUPABASE_SECRET_KEY` = *(your Supabase Secret / `service_role` Key — **NO `VITE_` prefix!** Enables 1-click real Auth user creation & deletion inside `/admin` → Roles & Users safely server-side.)*
   *(Note: `vite.config.ts` automatically detects Render's built-in `RENDER=true` flag and builds with `base: '/'`. `server.mjs` automatically handles SPA fallback for `/admin` — no separate Redirects/Rewrites rule needed.)*
4. Click **Deploy web service**.
5. **Keep-alive ping:** Point your uptime monitor (e.g., UptimeRobot / cron-job.org every 10–14 min) at:
   `https://<your-service>.onrender.com/health`
   *(Returns `200 OK` JSON `{ "status": "ok", ... }` with `Cache-Control: no-store`.)*

---

## Step 6: Later — Connecting Your `.co.za` Domain
When you purchase `hendrinaalliance.co.za` (or your chosen `.co.za` domain):
1. In Render → **Settings → Custom Domains**, add `hendrinaalliance.co.za` and `www.hendrinaalliance.co.za`, then copy the DNS records into your domain registrar.
2. In Supabase → **Authentication → URL Configuration**:
   - Set **Site URL** to `https://hendrinaalliance.co.za`.
   - Add `https://hendrinaalliance.co.za/**` and `https://www.hendrinaalliance.co.za/**` to **Redirect URLs**.
