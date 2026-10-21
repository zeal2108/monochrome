# Local notes service

## Key files

* `local-notes.types.ts` defines local note data and Zod input rules.
* `local-notes.queries.ts` provides create, list, get, update, and delete operations for the Dexie store in `src/lib/local.db.ts`.

## Conventions

* Keep this service in client code. Local notes live in the browser and do not use a server route.
* Validate note input and ids before writing or reading the store.
* List notes by `updatedAt`, newest first.
* Follow [the guest local notes spec](../../../docs/specs/0001-guest-local-notes.md) for the planned storage limit, hooks, and import flow.

_Drafted by /sync from the introducing change, worth a quick human pass._
