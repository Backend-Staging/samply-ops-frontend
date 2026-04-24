# Samply AI Ops — Frontend

Staff-only **AI operations command center** for monitoring chat, voice, automation, usage, costs, errors, leads, projects, and the human review queue. Includes an **AI Playground** to exercise the AI Gateway from the dashboard.

This repository is the **Vercel-hosted React UI**, intentionally **separate** from the Django/Wagtail API, AI Gateway, and Docker stack backend.

| | Link |
|---|-----|
| **Backend (API + Docker stack)** | [Backend-Staging/samply-ai-ops](https://github.com/Backend-Staging/samply-ai-ops) |
| **This repo (UI)** | Deploy on [Vercel](https://vercel.com) from this project |

---

## Table of contents

1. [Architecture](#architecture)
2. [Tech stack](#tech-stack)
3. [Prerequisites](#prerequisites)
4. [Environment variables](#environment-variables)
5. [Local development](#local-development)
6. [Deploying to Vercel](#deploying-to-vercel)
7. [Backend checklist (split deployment)](#backend-checklist-split-deployment)
8. [AI Gateway & CORS](#ai-gateway--cors)
9. [Security notes](#security-notes)
10. [Project structure](#project-structure)
11. [Troubleshooting](#troubleshooting)
12. [Relationship to the monorepo template](#relationship-to-the-monorepo-template)

---

## Architecture

```
┌─────────────────────┐         HTTPS (JWT Bearer)          ┌──────────────────────┐
│  Vercel (this app)  │ ─────────────────────────────────►│  Django Ops API      │
│  React SPA          │         REACT_APP_OPS_API_URL      │  /api/v1/ops/...     │
└──────────┬──────────┘                                     └──────────────────────┘
           │
           │  HTTPS (optional)                                ┌──────────────────────┐
           └────────────────────────────────────────────────►│  AI Gateway (FastAPI) │
                    REACT_APP_AI_GATEWAY_URL                 │  /api/chat/message   │
                                                              └──────────────────────┘
```

- **Ops API**: All `/ops/*` screens use **SimpleJWT** (`Authorization: Bearer <access>`). Tokens are obtained at **`/api/v1/token/`** (staff-only) and stored in `localStorage`.
- **AI Playground**: Calls the **AI Gateway** directly from the browser unless you proxy through your API (not configured in this template).

---

## Tech stack

| Area | Choice |
|------|--------|
| UI | React 18, Create React App 5 |
| Routing | React Router 6 |
| HTTP | Axios (interceptors for JWT refresh) |
| Styling | Bootstrap 5, Reactstrap, SCSS theme |
| State | Redux (+ existing template slices) |
| Hosting | **Vercel** (static build + SPA fallback) |

---

## Prerequisites

- **Node.js** ≥ 18 (see `engines` in `package.json`)
- **npm** or **yarn** (examples use `npm`)
- A **running backend** (or public URL) that exposes:
  - `POST /api/v1/token/` (staff login)
  - `GET/POST … /api/v1/ops/...` (ops resources)
- For **AI Playground** against a remote gateway: a **public AI Gateway** URL and CORS that allows your Vercel origin (see below)

---

## Environment variables

Create React App only reads variables prefixed with **`REACT_APP_`**. They are **baked in at build time** on Vercel—changing them requires a **new deployment**.

| Variable | Required | Description |
|----------|----------|-------------|
| `REACT_APP_OPS_API_URL` | **Yes** | Base URL for the ops API, **including `/api/v1`**, no trailing slash. Example: `https://api.yourdomain.com/api/v1` |
| `REACT_APP_AI_GATEWAY_URL` | No | Full origin for the AI Gateway (e.g. `https://gateway.yourdomain.com`). If unset, the app defaults to same-origin `/api/ai-gateway`, which only works if the UI and gateway share one host (e.g. Nginx). **On Vercel, set this to your real gateway URL** to use the Playground. |

Copy [`.env.example`](.env.example) to `.env` for local development.

---

## Local development

```bash
git clone https://github.com/Backend-Staging/samply-ops-frontend.git
cd samply-ops-frontend
npm ci
cp .env.example .env
# Edit .env: point REACT_APP_OPS_API_URL (and optional gateway) at your backend
npm start
```

- App: [http://localhost:3000](http://localhost:3000)
- Ops login: [http://localhost:3000/ops/login](http://localhost:3000/ops/login)

Production bundle locally:

```bash
npm run build
```

Output is in `build/`.

---

## Deploying to Vercel

### 1. Push this repository to GitHub

Connect the repo to Vercel (**Add New → Project → Import**).

### 2. Build settings

| Setting | Value |
|---------|--------|
| Framework preset | **Create React App** |
| Build command | `npm run build` (default) |
| Output directory | `build` (default) |
| Install command | `npm ci` or `npm install` |

`vercel.json` adds:

- **SPA fallback**: all non-file routes serve `index.html` so `/ops/login` and deep links work on refresh.
- **Long cache** for `/static/*` hashed assets.

### 3. Environment variables on Vercel

In **Project → Settings → Environment Variables**, add at least:

- `REACT_APP_OPS_API_URL` = `https://<your-api-host>/api/v1`
- `REACT_APP_AI_GATEWAY_URL` = `https://<your-gateway-host>` (if you use the Playground)

Apply to **Production** (and **Preview** if you want preview deployments to hit a staging API).

Redeploy after any env change.

### 4. Custom domain (optional)

Attach your domain under **Project → Settings → Domains**. Use **HTTPS** only in production.

### 5. CLI (optional)

```bash
npm i -g vercel
cd samply-ops-frontend
vercel
vercel --prod
```

---

## Backend checklist (split deployment)

When the UI on Vercel calls the API on another host, the **Django** project must allow your frontend origin.

### CORS

In the backend (`CORS_ALLOWED_ORIGINS` / `corsheaders`), include your Vercel URL(s), for example:

- `https://samply-ops-frontend.vercel.app`
- `https://ops.yourdomain.com`

Use **exact** origins (scheme + host, no path). For preview deployments you may add `https://*.vercel.app` only if your CORS library supports patterns (django-cors-headers can use `CORS_ALLOWED_ORIGIN_REGEXES` for preview apps—tighten this for production).

### Django `ALLOWED_HOSTS`

Set to your API hostnames (not the Vercel hostname).

### JWT / staff users

- Only **`is_staff`** users can obtain tokens at `/api/v1/token/`.
- Ops routes remain **staff-only**; this frontend does not change backend permissions.

### Cookies vs JWT

This app uses **Bearer tokens** in headers (not session cookies), so you do not need `credentials: 'include'` for the ops client. **CORS** must still allow the Vercel origin for browser preflight.

---

## AI Gateway & CORS

The **AI Playground** sends `POST` requests from the browser to `REACT_APP_AI_GATEWAY_URL`.

- The template AI Gateway enables **permissive CORS** (`allow_origins=["*"]`) for development flexibility. For production, restrict `allow_origins` to your Vercel production (and staging) URLs.
- Ensure the gateway URL uses **HTTPS** to avoid mixed-content blocking when the UI is on HTTPS.

---

## Security notes

1. **JWTs in `localStorage`** — XSS in any script on the page could exfiltrate tokens. Keep dependencies updated, avoid untrusted third-party scripts, and use a strict **Content-Security-Policy** on Vercel if you harden further.
2. **Staff-only** — The UI is for internal operators; combine with SSO/VPN/network restrictions as your org requires.
3. **Secrets** — Never commit `.env`. Only `REACT_APP_*` belong in the client; **API keys** stay on the server/gateway.

---

## Project structure (high level)

| Path | Purpose |
|------|---------|
| `src/pages/ops/` | Ops dashboard, login, resource pages, AI Playground |
| `src/layouts/OpsLayout.jsx` | Ops shell + sidebar |
| `src/services/opsApi.js` | Axios client, JWT storage, refresh interceptor |
| `src/services/aiGatewayApi.js` | AI Gateway chat helper |
| `src/routes/OpsProtectedRoute.jsx` | Guards `/ops/*` |
| `public/` | Static assets |
| `vercel.json` | SPA rewrites + cache headers |

---

## Troubleshooting

| Symptom | Likely cause | What to check |
|---------|----------------|---------------|
| Browser: *CORS policy* blocked | API or gateway missing Vercel origin | Backend `CORS_ALLOWED_ORIGINS`, gateway `CORSMiddleware` |
| `401` on all ops calls | Wrong API URL or expired token | `REACT_APP_OPS_API_URL`, log in again at `/ops/login` |
| `Network Error` / timeout | API down, wrong URL, or mixed content | HTTPS vs HTTP, firewall, deployment URL |
| AI Playground fails; rest works | Gateway URL or CORS | `REACT_APP_AI_GATEWAY_URL`, gateway logs, CORS |
| Refresh on `/ops/...` → 404 on Vercel | Missing SPA rewrite | Ensure `vercel.json` is committed and project uses it |

---

## Relationship to the monorepo template

This project was **extracted** from the Samply **`buisness/React/Admin`** tree that ships with [samply-ai-ops](https://github.com/Backend-Staging/samply-ai-ops) (Docker + Nginx + embedded build). **Treat this repo as the source of truth** for the production UI on Vercel; sync changes from here back into the monorepo only if you still maintain both.

---

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Dev server |
| `npm run build` | Production build → `build/` |
| `npm test` | Jest / RTL |

---

## License

Private / internal use unless otherwise stated by the repository owner.
