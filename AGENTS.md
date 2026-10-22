# markdown_notes_app

## Stack

| Area | Choice |
| --- | --- |
| Language and runtime | TypeScript, Node.js |
| Framework | Next.js 16 with React 19 and the App Router |
| Data and auth | MongoDB, Mongoose, Better Auth |
| UI | Tailwind CSS 4, shadcn, Radix UI, Motion |
| Package manager | npm |

## Build approach

Tracer Bullet (build one thin complete path before adding more detail).

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Specs

Store specs in `docs/specs/` using `NNNN-title.md`.

## Rules

* Use the `@/` alias for imports from `src`.
* Keep database access in `src/services` and models in `src/models`.
* Keep route handlers in `src/app/api` thin. Validate request input at the boundary, then call services.
* Mark interactive components with `"use client"`. Keep pages as server components unless browser state is needed.
* Use Zod for new request and form validation.
* Use the shared UI primitives in `src/components/ui` and the `cn` helper for conditional classes.
* Use Better Auth for new session work. Treat the custom JWT code as legacy until it is fully removed.
* Keep secrets in environment variables. Update `.env.example` whenever a required variable changes.

## Context files

* [src/app/AGENTS.md](src/app/AGENTS.md): App Router pages, route handlers, server actions, and the auth migration.
* [src/services/local-notes/AGENTS.md](src/services/local-notes/AGENTS.md): Browser note storage in IndexedDB.

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._
