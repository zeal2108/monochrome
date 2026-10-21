# Dexie notes learning progress

## Goal

Build a local first Markdown notes experience with Dexie and`dexie-react-hooks`.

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
* [ ] Enforce the 50 MiB local data limit.
* [x] Replace the editor's current storage behavior with IndexedDB.
* [ ] Render reactive local note lists with `useLiveQuery`.
* [ ] Add authenticated selected-note import, batch progress, and failed-only retry feedback.
* [ ] Test local notes, quota handling, legacy-storage removal, and import behavior.

## Next step

The version 1 `LocalNotesStore` now exists in `src/lib/local.db.ts`, with a string `id` primary key and an `updatedAt` index. The client only CRUD service in `src/services/local-notes/local-notes.queries.ts` validates every write, creates browser UUIDs, lists notes newest first, preserves `createdAt` during edits, and handles read and delete operations. Guest note creation in the editor now writes through `createLocalNote` to IndexedDB.

The next step is enforcing the 50 MiB local data limit. Measure the proposed `LocalNote` collection change in UTF 8 bytes before a create or update write. Reject an oversized write before it changes IndexedDB, leaving the editor content intact so the UI can show recovery guidance.

## Resume prompt

Read `docs/learning/dexie-notes-progress.md` and guide me from the next unchecked step. Do not write code for me.
