# Alex Morgan — Full-Stack Portfolio

A production-style developer portfolio, refactored from a single static HTML file into a
**monorepo** with a **Next.js + React + TypeScript** frontend, an **Express + TypeScript** API,
and a **SQLite** database. Every public section is dynamic and editable from a protected
**admin dashboard**.

## Architecture

```
.
├── frontend/                 # Next.js 14 (App Router) + React + Tailwind CSS + TypeScript
│   ├── app/
│   │   ├── page.tsx          # Public home (force-dynamic, reads the API)
│   │   ├── blog/[id]/        # Dynamic article pages
│   │   └── admin/            # Login + protected admin dashboard
│   ├── components/
│   │   ├── sections/         # All public sections (Hero, About, Projects, ...)
│   │   ├── cards/            # Reusable content cards
│   │   ├── ui/               # Primitives (Reveal, FilterTabs, SkillBar, ...)
│   │   └── admin/            # Admin shell, generic CRUD manager, form fields
│   └── lib/                  # Types, fallback data, public + admin API clients
└── backend/                  # Express + TypeScript REST API
    ├── src/
    │   ├── db/               # SQLite connection, schema, seed, repositories
    │   ├── routes/           # Public, contact and admin routers
    │   ├── controllers/      # Request handlers
    │   ├── middleware/       # Auth, errors, 404
    │   ├── validators/       # Zod schemas
    │   ├── lib/              # Password hashing, sessions, message store
    │   └── data/             # Seed content (used only on first run)
    └── data/                 # SQLite database + uploaded images (runtime, gitignored)
```

### Design principles

- **SQLite is the source of truth** — the API reads/writes a real database via Node's
  built-in `node:sqlite` (no native dependencies). On first boot the schema is created and
  seeded from `backend/src/data/*`; every later change comes from the admin dashboard.
- **Truly dynamic frontend** — the home page and blog pages use `force-dynamic` and
  `cache: 'no-store'`, so admin edits appear on the next request. A bundled fallback keeps
  the site renderable if the API is temporarily unreachable.
- **Component-driven admin** — one generic `ResourceManager` powers CRUD for projects,
  skills, skill groups, experience, education, blog posts and repos. Profile and GitHub are
  singleton editors; messages have their own inbox UI.
- **Type-safe end to end** — shared TypeScript models, Zod validation on every write, and
  parameterised SQLite statements.
- **Session auth without extra deps** — scrypt password hashing and DB-backed sessions with
  an httpOnly cookie; no JWT or bcrypt dependency required.

## Getting started

```bash
npm install
npm run dev
```

- Frontend: http://localhost:3000
- Backend:  http://localhost:4000  (`GET /api/health`)
- Admin:    http://localhost:3000/admin

Seed an admin account on first run with `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_NAME`
(see below). Defaults when unset:

```
Email:    admin@portfolio.dev
Password: admin12345
```

> Change these immediately in any non-local environment.

### Resetting the database

```bash
npm run db:reset   # deletes the SQLite file and uploads; both are recreated on next boot
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run backend + frontend together |
| `npm run build` | Type-check and build both apps |
| `npm run start` | Run built apps in production mode |
| `npm run typecheck` | TypeScript checks for both apps |
| `npm run db:reset` | Delete the SQLite DB and uploads so everything reseeds on next start |

## Environment variables

Frontend (`frontend/.env.local`):

```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Backend (`backend/.env`):

```
PORT=4000
CORS_ORIGIN=http://localhost:3000
DB_PATH=/absolute/path/to/portfolio.db   # optional; defaults to backend/data/portfolio.db
ADMIN_EMAIL=admin@portfolio.dev          # optional first-run seed
ADMIN_PASSWORD=admin12345                # optional first-run seed
ADMIN_NAME=Portfolio Admin               # optional first-run seed
SESSION_COOKIE=portfolio_sid             # optional
SESSION_TTL_MS=604800000                 # optional (default 7 days)
COOKIE_SECURE=false                      # optional; defaults to true when NODE_ENV=production
```

## Deploying on Vercel (services)

The repository is configured for a single Vercel project with two
[services](https://vercel.com/docs/services): `frontend` (Next.js) and `backend` (Express).

`vercel.json` declares:

- Public `/api/*` and `/uploads/*` rewrites to `backend`.
- Everything else to `frontend`.
- A `BACKEND_URL` service binding injected into `frontend` for server-side API calls.
- `backend` deploys from `backend/src/server.ts`, which exports the Express app. Vercel
  bundles the TypeScript source; the gitignored `dist/` folder is only used by local
  `npm start`.

Set these project environment variables in Vercel:

```
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=use-a-strong-password
ADMIN_NAME=Portfolio Admin
COOKIE_SECURE=true
```

Do **not** set `NEXT_PUBLIC_API_URL` or `BACKEND_URL` manually. The browser talks to the
backend through the same-origin `/api` rewrite, and server-side rendering uses the binding.
On Vercel, `DB_PATH` automatically defaults to `/tmp/portfolio.db`.

> **Storage caveat:** Vercel Functions have an ephemeral filesystem. SQLite data and uploaded
> images written to `/tmp` do not survive cold starts and are not shared across instances, so
> admin edits, sessions, and uploads are only best-effort in previews/demos. For durable
> production data, use a persistent database and object storage instead.

Run `vercel dev` locally to exercise both services and the binding together.

### Using two separate Vercel projects

If the backend is deployed as its own Vercel project, do not use the root `vercel.json`
services config for that deployment. Configure:

- Backend project: Root Directory `backend`, Framework Preset `Express`, Node.js `24.x`,
  entrypoint `src/server.ts`, and the `ADMIN_*` / `COOKIE_SECURE` variables.
- Frontend project: Root Directory `frontend`, Framework Preset `Next.js`, and:
  - `BACKEND_URL=https://your-backend.vercel.app` for server-side requests.
  - `BACKEND_ORIGIN=https://your-backend.vercel.app` so Next.js proxies `/api/*` and
    `/uploads/*` through the frontend domain.
  - Leave `NEXT_PUBLIC_API_URL` unset so browser requests stay same-origin.

Verify the backend first at `https://your-backend.vercel.app/api/health`. It must return
`200` with `{"status":"ok"}` before the frontend can use it.

## Media uploads

Profile photos, blog cover images and inline article images are uploaded from the admin
dashboard and stored on disk in `backend/data/uploads` (gitignored). The API accepts raw image
bytes at `POST /api/admin/uploads`, validates the magic bytes, and serves the result from
`/uploads/<file>`.

- Formats: PNG, JPEG, WebP, GIF
- Maximum size: 5 MB
- Replacing or removing a profile photo deletes the previous file automatically
- The frontend resolves the stored path with `NEXT_PUBLIC_API_URL`, so it works in both
  development and production without hardcoding an origin

## Public API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/portfolio` | Full composed payload (profile → github) |
| GET | `/api/profile` | Profile / hero information |
| GET | `/api/skills` | Skills + skill groups |
| GET | `/api/projects?category=` | Projects (optionally filtered) |
| GET | `/api/experience` | Work experience |
| GET | `/api/education` | Education & certifications |
| GET | `/api/blog` | Blog posts |
| GET | `/api/blog/:id` | Single blog post by id/slug |
| GET | `/api/repos` | Pinned repos + GitHub stats |
| POST | `/api/contact` | Submit a contact message (stored in SQLite) |

## Admin API

All admin routes except login/logout require a valid session cookie.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/admin/login` | Sign in and set the session cookie |
| POST | `/api/admin/logout` | Clear the session |
| GET | `/api/admin/me` | Current admin |
| GET | `/api/admin/stats` | Counts + unread messages + recent inbox |
| GET/PUT | `/api/admin/profile` | Read/update profile |
| GET/PUT | `/api/admin/github` | Read/update GitHub section copy and stats |
| POST | `/api/admin/uploads` | Upload an image (raw bytes, max 5 MB) |
| GET/POST | `/api/admin/:collection` | List/create a collection |
| PUT/DELETE | `/api/admin/:collection/:id` | Update/delete a record |
| GET | `/api/admin/messages` | List contact messages |
| PATCH | `/api/admin/messages/:id/read` | Mark a message read/unread |
| DELETE | `/api/admin/messages/:id` | Delete a message |

`:collection` is one of `projects`, `skills`, `skill-groups`, `experience`, `education`,
`blog`, `repos`.

## Admin dashboard

| Route | Section |
| --- | --- |
| `/admin/login` | Sign in |
| `/admin` | Animated dashboard with KPI cards, charts, content health and inbox |
| `/admin/profile` | Hero tech orbit, photo upload, bio, contact details, stats, highlights |
| `/admin/projects` | Featured work |
| `/admin/skills` | Skill cards + proficiency groups |
| `/admin/experience` | Career timeline |
| `/admin/education` | Degrees & certifications |
| `/admin/blog` | Articles, cover image and Summernote-style rich text editor |
| `/admin/github` | Open Source section copy, GitHub stats, heatmap and pinned repos |
| `/admin/messages` | Contact inbox |

The hero visual is a dynamic tech orbit: choose one to six technologies, pick a Devicon class
and color, and reorder them from **Admin → Profile**. The change publishes to the live site
immediately.

Blog posts are written with a Summernote-style rich text editor (Quill) for headings, lists,
code, quotes, links and inline images. Cover and inline images are uploaded directly from the
post form. Other nested arrays (social links, stats, highlights, skill group items) are edited as validated JSON
in the admin forms. Success and error feedback appears as animated toasts, and the admin UI is
fully theme-aware with reduced-motion support.
