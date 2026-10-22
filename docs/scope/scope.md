# Scope: Monochrome notes

Monochrome notes lets people capture ideas locally or in an account. The current slice makes guest note storage practical and gives users a chosen route into cloud storage.

**Build approach:** Tracer Bullet (build one thin complete path before adding more detail).
**Workflow:** Alpha (run `/check verify` after `/develop`).

_These are recommendations to keep the work orderly. You can skip a step when it does not fit the work._

## At a glance

| # | Feature | Phase | Status |
| --- | --- | --- | --- |
| 1 | Guest local notes | Slice 1 | in-progress |
| 2 | Authentication decision record | Next | in-progress |
| 3 | Cloud notes CRUD | Slice 2 | in-progress |

## Slice 1: Guest local notes

### 1. Guest local notes · in-progress

Let guests create and manage browser only notes, then choose selected notes to import after sign in.

**Done when:** Guests can manage notes in IndexedDB within 50 MB, and signed in users can import selected notes with visible progress and safe retry behavior.

- [x] Design it (spec): `/architect guest local notes`
- [ ] Build it: `/develop guest local notes`
  - [x] Local data and size control, covers AC-1, AC-3, AC-4, AC-8
  - [ ] Local and Cloud notes experience, covers AC-1, AC-2, AC-3
  - [ ] Secure selected import and progress, covers AC-5, AC-6, AC-7
- [ ] Verify it: `/check verify guest local notes`

Spec [0001](../specs/0001-guest-local-notes.md)
Code in `src/components/notes/NotesList.tsx` and `src/components/notes/LocalNoteDetail.tsx`.

## Next

### 2. Authentication decision record · in-progress

Record the current Better Auth session behavior and the remaining legacy JWT path before identity work grows further.

**Done when:** A reviewed spec states the session model, ownership rules, and the path for removing legacy authentication code.

- [x] Design it (spec): `/architect authentication decision record`

Spec [0002](../specs/0002-authentication-decision-record.md)

## Slice 2: Cloud notes

### 3. Cloud notes CRUD · in-progress

Let signed in users create, list, read, edit, and delete their cloud notes through authenticated API routes. Keep local notes separate; selected import follows this slice.

**Done when:** The cloud UI supports complete CRUD, every API action is scoped to the Better Auth owner, stale edits are rejected, and the unsafe user ID list route is retired.

- [x] Design it (spec): `/architect cloud notes CRUD`
- [ ] Build it: `/develop cloud notes CRUD`
  - [ ] Secure the cloud API and ship the first create and list path, covers AC-1, AC-2, AC-6, AC-8
  - [ ] Add owned read, manual edit, revision conflict handling, and confirmed deletion, covers AC-3, AC-4, AC-5, AC-6
  - [ ] Complete Cloud navigation, paging, recovery states, and old page migration, covers AC-1, AC-7, AC-8
- [ ] Verify it: `/check verify cloud notes CRUD`

Spec [0004](../specs/0004-cloud-notes-crud.md)
