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
| 4 | Tactile visual foundation | UI foundation | done |
| 5 | Notes workspace refresh | UI slice 1 | in-progress |
| 6 | Note editor refresh | UI slice 2 | planned |
| 7 | Account entry refresh | UI slice 3 | planned |
| 8 | Landing feature touch ups | UI slice 4 | planned |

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
- [x] Build it: `/develop cloud notes CRUD`
  - [x] Secure the cloud API and ship the first create and list path, covers AC-1, AC-2, AC-6, AC-8
  - [x] Add owned read, manual edit, revision conflict handling, and confirmed deletion, covers AC-3, AC-4, AC-5, AC-6
  - [x] Complete Cloud navigation, paging, recovery states, and old page migration, covers AC-1, AC-7, AC-8
- [ ] Verify it: `/check verify cloud notes CRUD`

Spec [0004](../specs/0004-cloud-notes-crud.md)
Code in `src/app/api/notes/`, `src/services/notes/`, and `src/app/notes/cloud/`.

## UI foundation

### 4. Tactile visual foundation · done

Define a restrained tactile hardware and deconstructed industrial visual language for the app. Keep writing and navigation clear, fast, and quiet; use the Off-White reference as inspiration for composition and labeling, not as branding to copy.

**Done when:** A design spec defines typography, color, surfaces, borders, spacing, labels, motion, responsive behavior, and reusable controls, with readable text, visible focus, and reduced motion support.

- [x] Design it (spec): `/architect tactile visual foundation`
- [x] Build it: `/develop tactile visual foundation`
  - [x] Design contract and scoped tokens on the Local path, covers AC-1, AC-2, AC-3, AC-4, AC-8
  - [x] Shared controls, state cues, and reduced motion, covers AC-4, AC-5, AC-6, AC-7
  - [x] Contrast, input, mobile, and hero checks, covers AC-1, AC-2, AC-3, AC-5, AC-6, AC-7, AC-8
- [x] Verify it: `/check verify tactile visual foundation`

Spec [0006](../specs/0006-tactile-visual-foundation.md). Code in `design.md`, `src/app/globals.css`, `src/app/notes/page.tsx`, `src/app/notes/newNote/page.tsx`, and `src/components/notes/NotesList.tsx`.

## UI slice 1: Notes workspace

### 5. Notes workspace refresh · in-progress

Apply the visual language to the note library and navigation, starting with local notes and extending to the Cloud view as its existing CRUD slice lands. Make storage location and the primary action easy to understand.

**Done when:** People can scan and open notes, create a note, and distinguish Local from Cloud across desktop and mobile layouts; loading, empty, and error states remain clear.

- [x] Design it (spec): `/architect notes workspace refresh`
- [ ] Build it: `/develop notes workspace refresh`
  - [ ] Shared frame and complete Local list path, covers AC-1, AC-2, AC-3, AC-4, AC-6, AC-7
  - [ ] Cloud list frame and recovery states after Cloud CRUD, covers AC-1, AC-3, AC-5, AC-6, AC-7
  - [ ] Responsive and accessibility checks, covers AC-2, AC-4, AC-5, AC-6
- [ ] Verify it: `/check verify notes workspace refresh`

Spec [0005](../specs/0005-notes-workspace-refresh.md).

## UI slice 2: Editor

### 6. Note editor refresh · planned · needs a decision

Give the create and edit flows a tactile frame while keeping the writing area calm and the controls secondary to the text.

**Done when:** Local and Cloud editor surfaces use the shared visual language, and writing, save state, errors, and destructive actions remain clear and keyboard accessible.

- [ ] Design it (spec): `/architect note editor refresh`

## UI slice 3: Account entry

### 7. Account entry refresh · planned · needs a decision

Bring sign in and registration into the same system without adding friction to account entry or the guest path.

**Done when:** Both account pages use the shared visual language, forms and errors stay legible, and the guest path remains easy to find on desktop and mobile.

- [ ] Design it (spec): `/architect account entry refresh`

## UI slice 4: Landing details

### 8. Landing feature touch ups · planned

Make small visual adjustments to the feature cards so they connect to the refreshed app. Preserve the current hero, page structure, and feature card behavior described in spec 0003.

**Done when:** The feature section feels consistent with the app, and its expansion, keyboard behavior, and reduced motion support still work.

- [ ] Build it: `/develop landing feature touch ups`
