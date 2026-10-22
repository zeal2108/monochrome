# Guest local notes

**Status**: In Progress

## Summary

Guests and signed in users can create and manage notes in their browser. Notes live in IndexedDB, which is the browser database, and have a fixed 50 MiB app limit. Client hooks give screens reactive reads and separate mutation actions without server requests. Selected import into an account remains planned for a later slice.

## Context

> Premise note: This feature depends on the existing Better Auth session model, but that model has no design spec. This document treats the current session behavior as a constraint. A separate auth decision should be recorded before major identity changes.

The editor, local list, and local detail screen now use a shared Dexie service through client hooks. The local flow works for guests and signed in users in the same browser profile. Browser verification and the cloud import flow remain outstanding.

Guest notes must remain available without an account. They must be separate from cloud notes until the user chooses an import. A cloud import needs clear progress and safe retry behavior without adding a server job system.

## Requirements

**User stories**:

* As a guest, I want to create and manage local notes so that I can write without an account.
* As a signed in user, I want to choose local notes to import so that I can keep selected work in my cloud account.

**Acceptance criteria**:

* **AC-1**: A guest can create, view, edit, and permanently delete valid local notes in IndexedDB.
* **AC-2**: The notes interface has a clear Local and Cloud switch. The Local view states that its notes stay in this browser.
* **AC-3**: Local notes save automatically after an edit pause and also have a manual Save control. Title and content use the existing validation rules.
* **AC-4**: A save that would exceed 50 MiB is blocked. The editor keeps its content and shows current use plus guidance to clear old local notes.
* **AC-5**: A signed in user can select local notes for import. The list warns them to keep the tab open, shows progress, and shows completion on the notes list page.
* **AC-6**: Import keeps local copies, preserves their original dates in cloud copies, and does not create a duplicate cloud copy for the same account and local note id.
* **AC-7**: An import continues after an individual note fails, identifies failed notes, and lets the user retry only those notes.
* **AC-8**: Existing data under `monochrome:local-notes` is discarded. The app does not migrate it to IndexedDB.

## Options considered

### Option 1: Keep `localStorage`

Keep the current guest storage code and add screens around it.

**Pros**:

* No new package or database schema.

**Cons**:

* Browser quota is small and structured CRUD grows difficult.

### Option 2: IndexedDB with Dexie

Use Dexie and its React hooks for a typed browser database and live lists.

**Pros**:

* Supports a large structured note collection and reactive React views.
* Keeps browser database code out of page components.

**Cons**:

* Adds two packages and a schema version to maintain.

### Option 3: Cloud notes only

Require an account before any note can be saved.

**Pros**:

* One source of truth.

**Cons**:

* Removes the requested guest writing flow.

### Option 4: Call local services directly from each screen

Keep Dexie service calls inside page and component event handlers.

**Pros**:

* Adds no hook layer.

**Cons**:

* Repeats pending and error state across screens and does not define a standard reactive read contract.

## Decision

**Chosen option**: Option 2: IndexedDB with Dexie

Use Dexie and `dexie-react-hooks` for one local notes store. Keep local and cloud notes separate. Import selected notes to cloud in client managed batches while the notes page remains open.

Expose Dexie to client components through two read hooks and separate mutation hooks. `useLocalNotes` provides a reactive list ordered by `updatedAt`. `useLocalNote` provides a reactive record by ID. `useCreateLocalNote`, `useUpdateLocalNote`, and `useDeleteLocalNote` each expose their own mutation function, pending state, error state, and reset function. A mutation records its error and rethrows it so the calling screen can decide how to present it.

## Rationale

Dexie fits the existing React app and makes reactive local lists practical without hand written IndexedDB event code. Separate mutation hooks preserve a small, focused state boundary, so an edit failure cannot change the state of a delete control. A 50 MiB measured limit provides a stable product rule rather than relying on browser quota alone.

A server job system is not justified for this feature. Ten note browser batches give visible progress and limited retry work. The user can make an informed choice to keep the tab open during import.

## Feature design

**Data model sketch**:

| Record | Fields | Rules |
| --- | --- | --- |
| `LocalNote` | `id` string, `title` string, `content` string, `createdAt` Date, `updatedAt` Date | `id` is generated in the browser. The title is trimmed and has at least three characters. Content must contain non whitespace text; valid Markdown spacing is preserved. |
| Cloud `Note` | Existing note fields plus optional `sourceLocalId` string | Imports set `sourceLocalId`. A compound unique index on `createdBy` and `sourceLocalId` prevents a duplicate import for one account. Normal cloud creation leaves `sourceLocalId` empty. |

`LocalNote` has no user id and no cloud foreign key. A chosen import creates a separate cloud note owned by the authenticated user. Local notes remain unchanged after success.

**Client hook contract**:

| Hook | Inputs | Outputs | Rules |
| --- | --- | --- | --- |
| `useLocalNotes` | none | `notes`, `isLoading` | Uses `useLiveQuery` to return notes with newest `updatedAt` first. |
| `useLocalNote` | valid local note ID | `note`, `isLoading` | Uses `useLiveQuery` to return the current local record or no record. |
| `useCreateLocalNote` | none | `createLocalNote`, `isPending`, `error`, `reset` | Calls the create service. On failure, saves an `Error` and rethrows it. |
| `useUpdateLocalNote` | none | `updateLocalNote`, `isPending`, `error`, `reset` | Calls the update service. On failure, saves an `Error` and rethrows it. |
| `useDeleteLocalNote` | none | `deleteLocalNote`, `isPending`, `error`, `reset` | Calls the delete service. On failure, saves an `Error` and rethrows it. |

The hooks are client only and live under `src/hooks/local-notes`. They call the existing local note service functions. They do not create API routes, cloud writes, or a shared global mutation state. A successful Dexie mutation changes the observed table, and the read hooks refresh through `useLiveQuery`.

**State transitions**:

* Local note: editing, waiting to save after a pause, saving, saved, save blocked, deleted.
* Import item: selected, queued, importing, imported, failed, retrying.

**API surface**:

| Endpoint | Method | Key inputs | Key outputs | Auth | Key errors |
| --- | --- | --- | --- | --- | --- |
| Browser IndexedDB | local CRUD | `LocalNote` | local note or note list | none | unavailable database, 50 MiB limit |
| Client local note hooks | local reads and mutations | local note ID and validated write input | reactive data, mutation state, or error | none | validation error, missing note, unavailable database, 50 MiB limit |
| `/api/notes/import` | POST | up to 10 local notes with id, title, content, and original dates | one result per local note, cloud id or error | Better Auth session | 401, validation error, duplicate result, server error |
| `/api/notes` | POST | title and content | existing cloud note response | Better Auth session | existing behavior |

**Value sourcing**:

| Action | Value produced or displayed | Source |
| --- | --- | --- |
| Local note list | title, content preview, created time, updated time | `LocalNote` records in Dexie |
| Storage use | current bytes and remaining bytes | UTF 8 byte count of serialized `LocalNote` records, with a 50 MiB constant |
| Save status | waiting, saving, saved, or no normalized change | validated title and content snapshots compared with the last queued and saved snapshots, plus pending write count |
| Save error | unsaved editor content and reason | React form state and failed Dexie write |
| Import ownership | cloud note `createdBy` | Better Auth session on the server |
| Import dates | cloud created and updated time | selected `LocalNote` original dates |
| Import progress | completed, failed, and remaining counts | result from each ten note import request |
| Duplicate result | already imported status | cloud unique lookup by current user and `sourceLocalId` |

**Key invariants**:

* Only valid notes are written locally or imported.
* Every proposed local create or update is measured inside its Dexie write transaction before it commits. A write above 50 MiB never changes IndexedDB.
* Local and cloud views read different stores. Import is the only bridge.
* Import requests contain no account id. The server gets ownership from the session.
* The server treats a repeated local id for the same account as already imported, not as a new cloud note.
* A local delete is permanent only after user confirmation.
* Each mutation hook owns only its own pending and error state.
* Mutation hooks rethrow their recorded errors. Screens decide message placement and recovery UI.

**Security model**:

* Local notes are scoped to this browser profile and origin. Anyone using the same browser profile may see them.
* Only an authenticated Better Auth session may call the import route.
* The import route ignores any client supplied user identity and creates cloud notes for the session user.
* No regulated data or new secret is introduced.

**Configuration required**:

No new environment variables are required.

**Critical test scenarios**:

* Happy path: a guest creates, edits, views, and confirms deletion of a local note, verifies **AC-1** and **AC-3**.
* Hook isolation: an update failure shows only in the update hook, while a delete control remains available, verifies **AC-1**.
* Storage limit: a write above 50 MiB remains in the editor and shows recovery guidance, verifies **AC-4**.
* Markdown spacing: trailing spaces in valid content persist, while title only spacing changes do not leave an endless save status, verifies **AC-3**.
* Import: a signed in user selects more than ten notes and sees batch progress, preserved dates, and retained local copies, verifies **AC-5** and **AC-6**.
* Partial failure: one import batch result fails while later notes complete, then retry imports only the failed note, verifies **AC-7**.
* Auth: an import request without a session receives 401 and creates no cloud note, verifies **AC-5**.
* Duplicate: retrying an imported local id reports an existing import without creating another cloud note, verifies **AC-6**.

## Build plan

1. Add Dexie and `dexie-react-hooks`. Create a client only local notes module with the `LocalNote` schema, local CRUD functions, UTF 8 size measurement, and legacy `localStorage` removal, satisfies **AC-1**, **AC-4**, **AC-8**.
2. Add `useLocalNotes` and `useLocalNote` with `useLiveQuery`, then add separate create, update, and delete mutation hooks with isolated pending and error state, satisfies **AC-1**, **AC-3**.
3. Build the local notes list, local detail and editor flow, confirmation dialog, and automatic pause save with a manual Save control, satisfies **AC-1**, **AC-3**.
4. Add the Local and Cloud switch when cloud work resumes, satisfies **AC-2**.
5. Extend the cloud note model with optional `sourceLocalId` and a compound unique index with `createdBy`. Preserve supplied original dates only on trusted import handling, satisfies **AC-6**.
6. Add the authenticated `/api/notes/import` route. Validate each item, accept no more than ten items, derive user ownership from Better Auth, continue after item failures, and return item results, satisfies **AC-5**, **AC-6**, **AC-7**.
7. Add selected note import controls to the Local view. Send sequential ten note batches while the tab stays open, warn before leaving, show live progress, completion, and failed only retry controls on the notes list page, satisfies **AC-5**, **AC-7**.
8. Add focused tests for local CRUD, hooks, quota enforcement, legacy data removal, import authentication, duplicate protection, preserved dates, and partial batch retries, satisfies **AC-1**, **AC-3**, **AC-4**, **AC-5**, **AC-6**, **AC-7**, **AC-8**.

## Implementation progress

* [x] Dexie store, validated local CRUD, 50 MiB transaction checks, and legacy storage cleanup.
* [x] Reactive local hooks, list and detail screens, auto save after an 800 ms pause, manual save, confirmed deletion, and text save status.
* [x] New note creation writes locally for guests and signed in users. Valid Markdown content spacing is preserved.
* [ ] Verify local CRUD, quota rejection, and legacy cleanup in a browser.
* [ ] Build the Local and Cloud switch, selected import, progress, and retry flow when cloud work resumes.
* [ ] Test the import and authentication behavior.

## Consequences

**Positive**:

* Guests can maintain a meaningful local note collection without registration.
* The user controls whether and when notes reach cloud storage.
* Duplicate protection makes retry safe for one account.

**Negative / tradeoffs**:

* Local notes are tied to one browser and origin and can be lost with browser data clearing.
* Import stops if the notes page or tab closes.
* Preserved local copies can look like duplicates after import.
* Separate mutation hooks add small repeated wrapper code, but make screen state and failures easier to reason about.

**Neutral**:

* The existing `localStorage` guest data is intentionally removed.
* Dexie database schema changes need versioned upgrades in later work.

## Follow-up

* [ ] Record the declined Dexie Agent Skill and MCP discovery choice in the relevant `AGENTS.md` file during `/sync`.
* [x] Create an auth and session design spec before changing identity behavior beyond this feature. See [0002](0002-authentication-decision-record.md).

## Migration plan

**Strategy**: direct replacement for a small browser only guest store.

**Phases**:

1. Ship the Dexie local store and remove the legacy `monochrome:local-notes` value during first local store access.
2. Ship the Local and Cloud switch and the authenticated import route together.

**Rollback**: Revert the feature code. Removed legacy guest notes cannot be restored because the product choice is to discard them.

**Risks**: Browser storage can be unavailable, users can close the tab during import, and current cloud note access rules need careful ownership review.
