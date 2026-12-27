# Alex Morgan — Full-Stack Portfolio

A production-style developer portfolio, refactored from a single static HTML file into a
**monorepo** with a **Next.js + React + TypeScript** frontend, an **Express + TypeScript** API,
and a **persistent database** (SQLite locally, MongoDB Atlas/Turso in production). Every public section is dynamic and editable from a protected
**admin dashboard**.

## Architecture

```
.
├── frontend/                 # Next.js 14 (App Router) + React + Tailwind CSS + TypeScript
│   ├── app/
│   │   ├── page.tsx          # Public home (force-dynamic, reads the API)
│   │   ├── blog/               # Paginated article archive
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
    │   ├── db/               # Database connection, schema, seed, repositories
    │   ├── routes/           # Public, contact and admin routers
    │   ├── controllers/      # Request handlers
    │   ├── middleware/       # Auth, errors, 404
    │   ├── validators/       # Zod schemas
    │   ├── lib/              # Password hashing, sessions, message store
    │   └── data/             # Seed content (used only on first run)
    └── data/                 # Local SQLite database + uploaded images (runtime, gitignored)
```

### Design principles

- **A persistent database is the source of truth** — local development uses Node's built-in
  `node:sqlite`; production uses MongoDB Atlas (or Turso/libSQL as an alternative). On first
  boot the collections/schema are created and seeded from `backend/src/data/*`; every later
  change comes from the admin dashboard.
- **Truly dynamic frontend** — the home page and blog pages use `force-dynamic` and
  `cache: 'no-store'`, so admin edits appear on the next request. A bundled fallback keeps
  the site renderable if the API is temporarily unreachable.
- **Component-driven admin** — one generic `ResourceManager` powers CRUD for projects,
  skills, skill groups, experience, education, certifications, blog posts and repos. Profile and GitHub are
  singleton editors; messages have their own inbox UI.
- **Type-safe end to end** — shared TypeScript models, Zod validation on every write, and
  parameterised data access.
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

> Change these immediately in any non-local environment. The admin account is seeded only
> when the `admin_users` collection is empty; changing `ADMIN_*` later does not update an
> existing account. Delete the existing admin document and restart to reseed it.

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
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`NEXT_PUBLIC_SITE_URL` is optional; it defines the canonical origin used for SEO metadata,
sitemap and social images when the profile's **Site URL** is blank.

Backend (`backend/.env`):

```
PORT=4000
CORS_ORIGIN=http://localhost:3000
MONGODB_URI=mongodb+srv://...            # optional locally; enables MongoDB Atlas
MONGODB_DB=portfolio                     # optional; defaults to portfolio
TURSO_DATABASE_URL=libsql://...          # alternative when MONGODB_URI is unset
TURSO_AUTH_TOKEN=...                     # required when TURSO_DATABASE_URL is set
DB_PATH=/absolute/path/to/portfolio.db   # optional; local fallback only
ADMIN_EMAIL=admin@portfolio.dev          # optional first-run seed
ADMIN_PASSWORD=admin12345                # optional first-run seed
ADMIN_NAME=Portfolio Admin               # optional first-run seed
SESSION_COOKIE=portfolio_sid             # optional
SESSION_TTL_MS=604800000                 # optional (default 7 days)
COOKIE_SECURE=false                      # optional; defaults to true when NODE_ENV=production
```

Database selection order: MongoDB Atlas (`MONGODB_URI`), then Turso/libSQL
(`TURSO_DATABASE_URL`), then local SQLite at `DB_PATH` (default
`backend/data/portfolio.db`). Sessions, admin edits, and messages are stored in the selected
database; uploads still use the local filesystem.

## Deploying on Vercel

The current live deployment uses **two separate Vercel projects**:

| Project | Root Directory | Purpose |
| --- | --- | --- |
| `new-portpholio-frontend` | `frontend` | Next.js frontend |
| `new-portfolio` | `backend` | Express API |

### Backend project (`new-portfolio`)

- Framework: Express; Node `26.x`.
- Entrypoint: `backend/src/server.ts` exports the Express app. Vercel bundles the TypeScript
  source; the gitignored `dist/` folder is only used by local `npm start`.
- Set these environment variables:

```
MONGODB_URI=mongodb+srv://...
MONGODB_DB=portfolio
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=use-a-strong-password
ADMIN_NAME=Portfolio Admin
COOKIE_SECURE=true
```

The MongoDB Atlas Marketplace integration injects `MONGODB_URI` automatically when the
resource is connected to the project. Without a remote database, the backend falls back to
`/tmp/portfolio.db`, which is ephemeral on Vercel.

### Frontend project (`new-portpholio-frontend`)

- Root Directory: `frontend`.
- Set:

```
BACKEND_URL=https://new-portfolio-delta-ashen.vercel.app
BACKEND_ORIGIN=https://new-portfolio-delta-ashen.vercel.app
```

`frontend/next.config.mjs` rewrites `/api/:path*` and `/uploads/:path*` to
`BACKEND_ORIGIN`, so the browser stays same-origin and admin cookies work without CORS.
Do **not** set `NEXT_PUBLIC_API_URL` in production.

### Persistent database

The current deployment uses a MongoDB Atlas free-plan resource connected to `new-portfolio`.
Atlas injects `MONGODB_URI`; the app uses the `portfolio` database by default (override with
`MONGODB_DB`). Collections and seed data are created automatically on the first request, and
sessions, admin edits, and contact messages then survive cold starts.

If the Atlas resource is disconnected, reconnect it or set `MONGODB_URI` manually. Turso/libSQL
is still supported as an alternative: set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` when
`MONGODB_URI` is unset.

### Deploying with the CLI

Run these from the repository root, not from a service subdirectory:

```bash
npx vercel@latest deploy --prod --yes --project new-portfolio --logs
npx vercel@latest deploy --prod --yes --project new-portpholio-frontend --logs
```

The Vercel projects apply their Root Directory setting from the repository root. Deploying
from `backend/` or `frontend/` directly can produce a `backend/backend` path error. Commit and
push changes before Git-connected deployments, or they will overwrite CLI-only fixes.

### Optional: single-project services

The committed root `vercel.json` still supports a single Vercel project with
[services](https://vercel.com/docs/services) (`frontend` + `backend`). In that topology the
`BACKEND_URL` service binding is injected automatically; do not set it manually. Public
`/api/*` and `/uploads/*` are rewritten to the backend service. The two-project setup above is
the current production deployment.

> **Storage note:** With MongoDB Atlas configured, uploaded images are stored in the
> `uploaded_images` collection and served from `/uploads/<file>`, so they also survive cold
> starts. Without a remote database, uploads use the local filesystem and are ephemeral on
> Vercel.

## Media uploads

Profile photos, project card images, blog cover images and inline article images are uploaded
from the admin dashboard. With MongoDB Atlas configured they are stored in the
`uploaded_images` collection; otherwise they are written to `backend/data/uploads` (or
`/tmp/uploads` on Vercel). The API accepts raw image bytes at `POST /api/admin/uploads`,
validates the magic bytes, and serves the result from `/uploads/<file>`.

- Formats: PNG, JPEG, WebP, GIF
- Maximum size: 4 MB
- Replacing or removing a profile photo deletes the previous image automatically
- Project and blog images can be replaced from their editors
- The frontend uses relative `/uploads/...` URLs in production, so uploads work through the
  frontend proxy without hardcoding an origin

## SEO

Every public page renders complete search and social metadata: titles, descriptions, keywords,
canonical URLs, Open Graph and Twitter cards, and JSON-LD structured data (Person, WebSite,
BlogPosting, CreativeWork and Breadcrumbs).

- `/sitemap.xml` lists the home page, blog archive, articles (with cover images) and project
  detail pages.
- `/robots.txt` allows public pages and blocks `/admin` and `/api/`.
- `/og` generates a branded 1200×630 social share card when no image is configured.
- **Admin → Profile** exposes SEO settings: site URL, SEO title, meta description, keywords and
  an Open Graph share image with an upload preview.
- Blog articles and projects can be shared individually at `/blog/<id>` and `/projects/<id>`,
  each with its own metadata, canonical URL, structured data and image preview.

Set `NEXT_PUBLIC_SITE_URL` (for example `https://your-domain.com`) on the frontend when the
canonical origin is not the profile's **Site URL** or the Vercel deployment URL.

## Public API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/portfolio?blogLimit=` | Composed payload; optional blog preview limit |
| GET | `/api/profile` | Profile / hero information |
| GET | `/api/skills` | Skills + skill groups |
| GET | `/api/projects?category=` | Projects (optionally filtered) |
| GET | `/api/projects/:id` | Single project by id/slug |
| GET | `/api/experience` | Work experience |
| GET | `/api/education` | Education history |
| GET | `/api/certifications` | Professional certifications |
| GET | `/api/blog?page=&limit=` | Paginated blog posts with meta |
| GET | `/api/blog/:id` | Single blog post by id/slug |
| GET | `/api/repos` | Pinned repos + GitHub stats |
| POST | `/api/contact` | Submit a contact message (stored in the database) |

## Admin API

All admin routes except login/logout require a valid session cookie.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/admin/login` | Sign in and set the session cookie |
| POST | `/api/admin/logout` | Clear the session |
| GET | `/api/admin/me` | Current admin |
| PUT | `/api/admin/account` | Update admin name and email (requires current password) |
| PUT | `/api/admin/account/password` | Change admin password (signs out other sessions) |
| GET | `/api/admin/stats` | Counts + unread messages + recent inbox |
| GET/PUT | `/api/admin/profile` | Read/update profile |
| GET/PUT | `/api/admin/github` | Read/update GitHub section copy and stats |
| POST | `/api/admin/uploads` | Upload an image (raw bytes, max 4 MB) |
| GET/POST | `/api/admin/:collection` | List/create a collection |
| PUT/DELETE | `/api/admin/:collection/:id` | Update/delete a record |
| GET | `/api/admin/messages` | List contact messages |
| PATCH | `/api/admin/messages/:id/read` | Mark a message read/unread |
| DELETE | `/api/admin/messages/:id` | Delete a message |

`:collection` is one of `projects`, `skills`, `skill-groups`, `experience`, `education`,
`certifications`, `blog`, `repos`.

## Admin dashboard

| Route | Section |
| --- | --- |
| `/admin/login` | Sign in |
| `/admin` | Animated dashboard with KPI cards, charts, content health and inbox |
| `/admin/profile` | Hero tech orbit, photo upload, bio, contact details, stats, highlights and admin account settings (name, Gmail/email, password) |
| `/admin/projects` | Featured work |
| `/admin/skills` | Skill cards + proficiency groups |
| `/admin/experience` | Career timeline |
| `/admin/education` | Degrees |
| `/admin/certifications` | Professional credentials with certificate images |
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
