# Alex Morgan — Full-Stack Portfolio

A production-style developer portfolio, refactored from a single static HTML file into a
**monorepo** with a **Next.js + React + TypeScript** frontend and an **Express + TypeScript** backend.

## Architecture

```
.
├── frontend/          # Next.js 14 (App Router) + React + Tailwind CSS + TypeScript
│   ├── app/           # Routes, layout, global styles
│   ├── components/     # Reusable UI, sections and cards
│   ├── lib/           # Types, content data, API client, utils
│   └── providers/      # Theme provider
└── backend/           # Express + TypeScript REST API
    ├── src/
    │   ├── routes/     # Express routers
    │   ├── controllers/# Request handlers
    │   ├── data/       # Content source of truth
    │   ├── validators/ # Zod schemas
    │   ├── middleware/  # Error handling / 404
    │   └── lib/        # Contact message persistence
    └── data/           # Runtime storage for contact messages
```

### Design principles

- **Component-driven** — every repeated block (section headings, glass cards, tag chips,
  project/blog/education cards, timeline items, skill bars, social links) is a component.
- **Single source of truth** — content lives in `lib/data.ts` (frontend) and `src/data/*`
  (backend). The frontend fetches the API server-side and gracefully falls back to its local
  data so the site renders even if the backend is offline.
- **Type-safe end to end** — shared TypeScript models on both sides, Zod validation on input.
- **Accessible & SSR-friendly** — no jQuery-era DOM libraries. AOS is replaced by an
  `IntersectionObserver`-based `Reveal` component, Typed.js by a `Typewriter` component, and
  theming is handled by `next-themes` with no flash of incorrect theme.

## Getting started

```bash
# from the repo root
npm install
npm run dev
```

- Frontend: http://localhost:3000
- Backend:  http://localhost:4000  (`GET /api/health`)

Run the apps individually:

```bash
npm run dev:frontend
npm run dev:backend
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run backend + frontend together |
| `npm run build` | Type-check and build both apps |
| `npm run typecheck` | TypeScript checks for both apps |
| `npm run start` | Run built apps in production mode |

## Environment variables

Frontend (`frontend/.env.local`):

```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Backend (`backend/.env`):

```
PORT=4000
CORS_ORIGIN=http://localhost:3000
```

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check |
| GET | `/api/profile` | Profile / hero information |
| GET | `/api/skills` | Skills list |
| GET | `/api/projects` | Projects list |
| GET | `/api/experience` | Work experience |
| GET | `/api/education` | Education & certifications |
| GET | `/api/blog` | Blog posts |
| GET | `/api/repos` | Pinned GitHub repos + stats |
| POST | `/api/contact` | Submit a contact message |
