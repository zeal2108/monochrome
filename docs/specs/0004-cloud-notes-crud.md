# Cloud notes CRUD through API routes

**Status**: In Progress
**Date**: 2026-10-22

## Summary

Signed in users can create, list, read, edit, and delete cloud notes through authenticated API routes. The cloud view is reachable from the notes area, while the current local editor continues to save in this browser. This slice secures existing cloud reads and leaves local note import and its relationship to cloud notes for a later slice.

## Context

The current cloud API can create a note with a Better Auth session. Its note and user ID read routes do not check ownership. The old cloud pages use those routes, while the main notes page and new note editor now work locally. The app also has a legacy JWT server action for note creation; new cloud UI must use API routes and Better Auth.

The authentication decision in [0002](0002-authentication-decision-record.md) requires session derived ownership. The local note spec in [0001](0001-guest-local-notes.md) keeps browser notes separate and reserves selected import for later work. This spec delivers the Local and Cloud navigation without adding import behavior.

## Requirements

**User stories**:

* As a signed in user, I want to manage notes in my account so I can read them across sessions.
* As a guest, I want my local notes area to remain usable without an account.

**Acceptance criteria**:

* **AC-1**: A signed in user can open a Cloud view and see only their notes, newest update first, 50 at a time with Load more. The Local view remains available to everyone and states where its notes live.
* **AC-2**: A signed in user can create a cloud note from a separate Cloud new note action. The server derives its owner from the Better Auth session. Title and content follow the local note validation rules, and valid Markdown spacing is retained.
* **AC-3**: A signed in user can open one owned cloud note, edit it with a manual Save control, and see clear loading, saving, success, and failure feedback. A failed save retains the editor draft.
* **AC-4**: Saving an older revision returns a conflict without overwriting newer content. The editor keeps the draft and offers Reload latest before another save.
* **AC-5**: A signed in user can permanently delete an owned cloud note after confirmation. A stale deletion is rejected; neither operation changes a local note.
* **AC-6**: Every cloud list, read, create, update, and delete API requires a Better Auth session. Missing sessions receive 401. A missing or other user's note ID receives 404. Browser supplied owner IDs never grant access.
* **AC-7**: The Cloud view has useful empty, loading, and request failure states, including retry for a failed page load. Guests who follow a Cloud link are sent to sign in, while local notes remain accessible.
* **AC-8**: The user ID based cloud list API is retired. Old cloud page links no longer expose another user's notes, and new cloud UI uses only session scoped API routes.

## Options considered

### Option 1: Extend the existing routes in place

Keep `/api/notes` and `/api/notes/[noteId]`, add ownership checks and missing methods, then move the cloud UI to them.

**Pros**: Reuses the current model and create route, with a small API surface.

**Cons**: Existing unsafe read paths need explicit retirement.

### Option 2: Add a parallel version of the cloud API

Build new routes beside the existing ones, then migrate callers.

**Pros**: Old callers can continue during a longer rollout.

**Cons**: Leaves an unsafe route exposed during the transition and duplicates a small API.

### Option 3: Use server actions for cloud CRUD

Add cloud mutations through Next.js server actions.

**Pros**: React forms can call actions directly.

**Cons**: Conflicts with the chosen API route boundary and risks extending the legacy JWT action path.

## Decision

**Chosen option**: Option 1: Extend the existing routes in place.

Use Better Auth for every request, validate at the route boundary, and keep owner filtered MongoDB work in `src/services/notes`. Use REST API routes for the cloud UI. Keep `/notes/newNote` local. Add `/notes/cloud`, `/notes/cloud/new`, and `/notes/cloud/[noteId]` for cloud work. Do not add import endpoints, `sourceLocalId`, or local cloud linking in this slice.

## Rationale

The current app already has a Mongoose Note model, Better Auth session lookup, and a cloud create route. Fixing that path is smaller than maintaining a second API. A dedicated cloud editor makes the storage destination clear. Manual Save keeps the first cloud write flow easy to recover from when a request fails. A revision number prevents a stale browser tab from silently replacing newer work.

## Feature design

**Data model sketch**:

| Entity | Fields | Relationship and rules |
| --- | --- | --- |
| Better Auth user | `id` string | One user owns many cloud notes. The session provides this ID. |
| Cloud `Note` | `_id` MongoDB ObjectId, `title` string, `content` string, `createdBy` string, `createdAt` Date, `updatedAt` Date, `revision` nonnegative integer | `createdBy` references the Better Auth user ID as a string. `revision` starts at 0 and increases once per successful edit. Title is trimmed and has at least three characters. Content must contain non whitespace text; valid Markdown spacing is preserved. |

Add an index on `createdBy`, `updatedAt` descending, and `_id` descending for the Cloud list. Existing notes without `revision` are backfilled to 0. Keep their IDs, owners, content, and timestamps. The existing local `LocalNote` model is unchanged. Cloud notes created here have no local note ID field; import will define that relationship later.

**State transitions**:

* Cloud editor: loading, clean, edited, saving, saved, save failed, conflict, deleted.
* Cloud list: loading, empty, loaded, loading next page, page failed.

**API surface**:

All responses use `{ success: true, data }` or `{ success: false, error: { message } }`. Note responses serialize `_id` as a string and dates as ISO strings. Routes do not cache personalized responses.

| Endpoint | Method | Key inputs | Key outputs | Auth | Key errors |
| --- | --- | --- | --- | --- | --- |
| `/api/notes` | GET | Optional opaque `cursor` query value | `{ items: Note[], nextCursor: string \| null }`, at most 50 items | Better Auth session | 400 bad cursor, 401, 500 |
| `/api/notes` | POST | JSON `title`, `content` | Created Note, 201 | Better Auth session | 400 validation, 401, 500 |
| `/api/notes/[noteId]` | GET | MongoDB note ID in path | Owned Note, 200 | Better Auth session | 400 malformed ID, 401, 404, 500 |
| `/api/notes/[noteId]` | PUT | Path ID; JSON `title`, `content`, `expectedRevision` | Updated Note with incremented revision, 200 | Better Auth session | 400 validation, 401, 404, 409 conflict, 500 |
| `/api/notes/[noteId]` | DELETE | Path ID; `expectedRevision` in JSON body | Deleted note ID, 200 | Better Auth session | 400 validation, 401, 404, 409 conflict, 500 |

The list cursor contains the last item's `updatedAt` and `_id`; the service orders and continues by those same fields. The API validates the cursor and always filters by the session owner. Invalid path IDs return 400. A valid ID for another user's note returns 404. PUT replaces both editable fields. It atomically matches `_id`, `createdBy`, and `revision`, then increments `revision` once. DELETE uses the same owner and revision condition. On a failed match, an owner filtered existence check distinguishes 404 from 409. A 409 response does not return or expose another user's note.

**UI surface**:

* `/notes` remains the Local view. Its switch links to `/notes/cloud`; signed out users can follow that link to sign in.
* `/notes/cloud` requires a session, shows the Cloud list, a Local link, and a separate Cloud new note action. It loads through GET `/api/notes`, appends pages, and offers retry without clearing already loaded notes. After successful sign in or registration, the existing auth UI lands here as required by spec 0002.
* `/notes/cloud/new` requires a session and submits POST `/api/notes`. It keeps the draft on validation or request failure, then opens the created cloud note on success.
* `/notes/cloud/[noteId]` requires a session. It reads and writes through the note API, saves only on manual action, retains unsaved text on failure, confirms deletion, and returns to the Cloud list after deletion. On 409 it keeps the draft and offers Reload latest; reloading is an explicit user action because it replaces the draft in the editor.
* Replace old `/notes/view/[noteId]` and `/notes/viewAll/[userId]` page usage with the new Cloud URLs. Existing links may redirect to a session scoped destination, but must never use the user ID to authorize data. Remove `/api/notes/user/[userId]` so it returns 404.

**Value sourcing**:

| Action | Value produced or displayed | Source |
| --- | --- | --- |
| Owner filter for every action | Better Auth user ID | Server session from request headers |
| Cloud title and content | Validated editor values | JSON request, checked by Zod at the route |
| Created and updated dates | Note timestamps | Mongoose timestamps, serialized by the API |
| Revision and conflict result | Current and expected revision | Note `revision` plus request `expectedRevision`; atomic owner filtered write |
| Cloud list order and next cursor | Update date and note ID | Last result in owner filtered MongoDB query |
| Save status and retained draft | Pending request, response, current form values | Cloud editor state |
| Local and Cloud navigation | Destination and session rule | Fixed app routes and Better Auth page guard |

**Key invariants**:

* Every read and write query for a cloud note includes `createdBy` from the Better Auth session. No query for user visible cloud data trusts a browser supplied user ID.
* Server validation and the MongoDB model agree on title and content rules. Cloud creation never trims valid Markdown content.
* A failed create, update, or delete leaves the stored note unchanged. A failed edit leaves the browser draft available.
* Successful PUT increases `revision` atomically. A stale PUT or DELETE changes nothing.
* Cloud CRUD does not read or write IndexedDB. Local CRUD does not call cloud routes.

**Security model**:

Cloud notes are private to their Better Auth owner. API requests without a session receive 401; protected page visits without one redirect to sign in. A valid ID owned by someone else is indistinguishable from a missing note to the caller. The legacy JWT server action remains outside this new path until the separate authentication cleanup in spec 0002; this feature does not expand it.

**Configuration required**:

No new environment variables or services are required.

**Critical test scenarios**:

* Create a cloud note, find it in the first list page, open it, edit it, then delete it with confirmation, verifies **AC-1**, **AC-2**, **AC-3**, **AC-5**.
* Create enough owned notes for a second page and confirm stable newest first loading without duplicates, verifies **AC-1**, **AC-7**.
* Submit invalid title or whitespace content, and valid Markdown with trailing spaces, verifies **AC-2** and **AC-3**.
* Open the same note in two tabs, save one, then save or delete from the stale tab; expect 409, retained draft, and no overwrite, verifies **AC-4** and **AC-5**.
* Call each API without a session, then call note APIs with another user's ID. Expect 401 or 404 and no disclosure or mutation, verifies **AC-6**.
* Open the Local and Cloud views signed out and signed in, then visit old user ID based routes, verifies **AC-7** and **AC-8**.
* Make a page load or save fail. Check retry and retained draft, verifies **AC-3** and **AC-7**.

## Build plan

1. Close the unsafe user ID list route, add `revision` with an idempotent backfill, owner filtered services, GET and POST `/api/notes`, and the signed in Cloud list plus Cloud new editor. Redirect old user ID pages to the session scoped list. The UI calls the new routes and shows the first 50 notes, satisfies **AC-1**, **AC-2**, **AC-6**, **AC-7**, **AC-8**.
2. Add owner filtered GET and PUT `/api/notes/[noteId]` and the Cloud detail editor with manual Save. Match revisions atomically and keep drafts on failures, satisfies **AC-3**, **AC-4**, **AC-6**.
3. Add revision guarded DELETE and confirmation in the Cloud detail UI, satisfies **AC-5**, **AC-6**.
4. Add Load more, Local and Cloud navigation, and failure and empty states. Move old detail page links to the owned detail route, and send successful sign in and registration to the Cloud list, satisfies **AC-1**, **AC-7**, **AC-8**.
5. Verify the complete browser path and add focused API and service checks for ownership, validation, ordering, conflicts, and deletion, satisfies **AC-1**, **AC-2**, **AC-3**, **AC-4**, **AC-5**, **AC-6**, **AC-7**, **AC-8**.

## Consequences

**Positive**:

* Cloud notes have one session based ownership rule across the full CRUD path.
* Users can choose local or cloud creation without silently changing the current local flow.
* Revision checks prevent stale tabs from silently overwriting newer edits.

**Negative and tradeoffs**:

* A revision field and conflict recovery UI add work to simple CRUD.
* The Cloud list needs page state and cursor handling.
* Cloud editing needs a network connection and can fail after the user types.

**Neutral**:

* Existing local notes and the deferred import plan remain separate.

## Follow-up

* [ ] Design local to cloud import and the `sourceLocalId` relationship after cloud CRUD is built and verified.
* [ ] Retire the remaining legacy JWT note action under the authentication cleanup in spec 0002.

## Migration plan

**Strategy**: Close the unsafe user ID route first, then update the existing cloud API in place.

**Phases**:

1. Remove the user ID list API, redirect its old page to the session scoped list, add the Note revision field, backfill existing notes to 0 without changing their owner or content, and add the list index.
2. Deploy the remaining session scoped routes and UI, then move existing detail page links to the new URL.

**Rollback**: Revert the new UI and routes if needed. Keep the additive revision field and index; they do not prevent the old model from reading notes. Do not restore the unsafe user ID API as a rollback path.

**Risks**: Existing notes may lack the new revision until backfill completes. Treat a missing revision as 0 during rollout and never accept an update without an expected revision. Check that no old page continues to call the retired user ID API.
