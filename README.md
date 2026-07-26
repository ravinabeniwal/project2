# LeadDesk Mini

A lightweight lead-capture and tracking tool: a public landing page with a
validated lead form, and an internal `/admin` desk to search leads and move
them through **New → Contacted → Closed**.

Built for the Digital Heroes Internship Qualification Task — **Role 04, Task A**.

## Live Deployment
- Landing page: `<add your deployed URL here>`
- Admin desk: `<same domain>/admin`
- Repo: `<add your GitHub URL here>`

## Tech Stack
**Frontend:** React 18, Vite, React Router, Axios, hand-written CSS (no UI framework)
**Backend:** Node.js, Express, express-validator
**Database:** MongoDB Atlas via Mongoose

## Data Model
A single `Lead` collection — kept intentionally flat, since the brief is a
single-entity intake pipeline, not a multi-object CRM:

| Field | Type | Notes |
|---|---|---|
| `name` | String | required, 2–100 chars |
| `email` | String | required, validated format, stored lowercase |
| `budget` | String | required, one of a fixed enum (`<$1k` … `$25k+`) |
| `message` | String | required, 10–1000 chars |
| `status` | String | enum: `New` / `Contacted` / `Closed`, defaults to `New` |
| `createdAt` | Date | set automatically by Mongoose timestamps |

A text index on `name` / `email` backs the admin search bar.

## API

| Method | Route | Description |
|---|---|---|
| `POST` | `/api/leads` | Create a lead. Validated with `express-validator`; returns `400` with field-level errors on failure. |
| `GET` | `/api/leads` | List leads, newest first. Supports `?search=` (matches name or email) and returns aggregate `stats` (total/new/contacted/closed) alongside the list. |
| `PUT` | `/api/leads/:id` | Update a lead's `status`. Validates `id` (Mongo ObjectId) and `status` (must be one of the three enum values). Returns `404` if the lead doesn't exist. |

Every error — bad input, an invalid ID, a database hiccup, anything
unexpected — funnels through a single `errorHandler` middleware, so the API
always responds with clean JSON and never crashes the process.

## Local Setup

### 1. Backend
```bash
cd server
npm install
cp .env.example .env   # then fill in your MongoDB Atlas connection string
npm run dev             # http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
npm run dev              # http://localhost:5173 (proxies /api to :5000)
```

Visit `http://localhost:5173` for the landing page and `/admin` for the desk.

## Deployment Notes
- **Backend:** deploy `server/` to Render, Railway, or Fly.io. Set `MONGODB_URI`,
  `CLIENT_URL`, and `NODE_ENV=production` as environment variables.
- **Frontend:** deploy `client/` to Vercel or Netlify. Set `VITE_API_URL` to your
  deployed backend's `/api` URL (or configure a rewrite/proxy so `/api/*`
  reaches the backend on the same domain).
- **Database:** MongoDB Atlas free tier (M0). Whitelist `0.0.0.0/0` in Atlas's
  network access list for the deployment host.

## Validation
- **Frontend:** required-field checks, an email regex, and a live character
  counter on the message field, with errors rendered beneath each input.
- **Backend:** mirrors every frontend rule with `express-validator`, so the
  API stays safe even if called directly (Postman, curl, another client).

## Scope note
Task A intentionally has **no login** on `/admin` — real authentication is
Task B's requirement ("add real login... not a hardcoded string"). Keeping
that out of Task A on purpose, rather than bolting on a half-built auth flow.

## Where I used AI
_(Fill this in before you submit — the task kit requires a short paragraph on
where you used AI and what you changed afterward. Be specific: what you
asked for, what you rewrote or removed, and why. You'll likely be asked
about this in the interview, so keep it honest to what you actually did.)_

---
Built for Digital Heroes Training Task — [digitalheroesco.com](https://digitalheroesco.com)
