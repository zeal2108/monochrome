# App Router

## Overview

This area contains pages, route handlers, and server actions. It serves the note experience and its authentication flows.

## Key files

| File | Owns |
| --- | --- |
| `api/auth/[...all]/route.ts` | Better Auth route handling |
| `api/notes/route.ts` | Authenticated note creation API |
| `actions/` | Legacy server actions and their shared response types |
| `notes/newNote/page.tsx` | Note editor that creates notes in IndexedDB for all users |
| `auth/login/page.tsx` | Sign in page and email or Google entry points |

## Conventions

* Use Next.js route handlers for HTTP APIs and return `NextResponse` JSON payloads with `success` and either `data` or `error`.
* Validate new note requests with Zod before calling a service.
* Get authenticated request sessions with `auth.api.getSession({ headers: req.headers })`.
* Keep browser state, form hooks, and local storage inside client components.
* The new note page writes to the Dexie store in `src/services/local-notes` for guests and signed in users.

## Gotchas

* Better Auth currently coexists with legacy JWT server actions and the `token` cookie. New work should use Better Auth unless it is part of removing the legacy path.
* Read note routes look up supplied note or user ids. Preserve or strengthen ownership checks when changing note access.
* The note detail page uses `NEXTAUTH_URL` as its server fetch base, while Better Auth is configured with `BETTER_AUTH_URL`. Keep this difference in mind when changing deployment settings.

_Drafted by /audit from the repo, worth a quick human pass. Edit freely: once a line stops matching this draft, later runs treat it as curated and will flag rather than overwrite it._
