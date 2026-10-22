# Dexie notes learning progress

## Goal

Build a local first Markdown notes experience with Dexie and `dexie-react-hooks`.

## Decisions made

* IndexedDB is the primary store for every user in this browser profile.
* The app enforces a 50 MiB local data limit.
* Signed in users select local notes to import to MongoDB.
* Import is upload only. Cloud notes are not downloaded into IndexedDB.
* Repeated imports report the same account and local-note id as already imported instead of creating duplicates.
* The browser-generated `LocalNote.id` is the only local identifier. On import, it becomes the cloud note's `sourceLocalId`; there is no separate `localId` field or local cloud foreign key.
* Duplicate-import protection is a MongoDB compound unique index on cloud `createdBy` and `sourceLocalId`.
* Dexie stores `createdAt` and `updatedAt` as `Date` values. Imports serialize them as ISO strings; the import route validates and assigns them as MongoDB `Date` values so cloud notes preserve their original local timestamps.
* Normal cloud-note creation may use the current time, but imported notes must explicitly use their validated local creation and update timestamps.
* Deleting a local note does not delete an existing cloud backup.
* Local notes may be visible to anyone using the same browser profile.

## Progress checklist

* [x] Install `dexie` and `dexie-react-hooks`.
* [x] Create the Dexie database and local note schema.
* [x] Create local note operations for create, list, read, update, and delete.
* [x] Enforce the 50 MiB local data limit.
* [x] Replace the editor's current storage behavior with IndexedDB.
* [x] Render reactive local note lists with `useLiveQuery`.
* [x] Add local note detail, editing, confirmed deletion, and manual and automatic save with text feedback.
* [x] Save new notes locally for guests and signed in users, and preserve valid Markdown spacing.
* [x] Remove the legacy `monochrome:local-notes` value on first local service access.
* [ ] Verify local create, list, view, edit, delete, save feedback, quota rejection, and legacy storage cleanup in a browser.
* [ ] Add authenticated selected-note import, batch progress, and failed-only retry feedback.
* [ ] Test import authentication, duplicate protection, preserved dates, and partial batch retries when cloud work resumes.

## Next step

The version 1 `LocalNotesStore` exists in `src/lib/local.db.ts`, with a string `id` primary key and an `updatedAt` index. The client only CRUD service in `src/services/local-notes/local-notes.queries.ts` validates every write, creates browser UUIDs, lists notes newest first, preserves `createdAt` during edits, and handles read and delete operations. New note creation writes to IndexedDB for both guests and signed in users.

The `/notes` page renders the local note list with `useLocalNotes`, and it reacts to Dexie writes. The local detail screen uses `useLocalNote`, `useUpdateLocalNote`, and `useDeleteLocalNote` for viewing, saving after an 800 ms edit pause or manually, and confirmed deletion. It compares validated editor snapshots with the queued and saved snapshots to avoid redundant writes and show waiting, saving, and saved text feedback.

Local create and update measure the proposed collection in UTF 8 bytes inside the write transaction. A write above 50 MiB is rejected before IndexedDB changes, and both editors retain the text with recovery guidance. The first local service access also discards the legacy `monochrome:local-notes` value.

Next, verify local create, list, view, edit, delete, quota handling, and legacy storage cleanup in a browser. The Local and Cloud switch and selected import remain later work.

## Resume prompt

Read `docs/learning/dexie-notes-progress.md` and guide me from the next unchecked step. Do not write code for me.
