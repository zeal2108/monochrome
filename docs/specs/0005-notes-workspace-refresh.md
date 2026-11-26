# 0005. Notes workspace refresh

**Date**: 2026-11-12
**Status**: Proposed

## Summary

The notes library gets a clearer frame for Local and Cloud notes while keeping the current two column cards and separate editor pages. A small desktop sidebar and mobile tabs make the storage choice visible. Dark list and navigation surfaces use restrained tactile details so the notes remain easy to scan.

## Context

The current `/notes` page shows Local notes as cards, but it has no persistent Local and Cloud navigation. The Cloud list is planned in [0004](0004-cloud-notes-crud.md) and is not yet available. Local notes already have a working browser store, a newest first list, and separate create and detail pages. This refresh must preserve those behaviors.

The design source is the current app UI and the scope. The generated mockup is not a layout source. You chose to keep the two column cards and separate list and editor pages. The visual direction calls for dark navigation and list surfaces, with the tactile hardware and industrial details kept secondary to note content. The shared visual foundation is specified in [0006](0006-tactile-visual-foundation.md) and is built before this refresh.

## Requirements

**User stories**:

* As a guest, I want to find and open my browser notes and know where they are stored.
* As a signed in user, I want a clear way to move between Local and Cloud notes without confusing their storage or actions.

**Acceptance criteria**:

* **AC-1**: `/notes` remains the Local list. A compact sidebar on desktop and tabs on mobile show Local and Cloud, identify the active location, and link to the correct route. A guest following Cloud reaches sign in as specified in 0004.
* **AC-2**: The Local list keeps two column cards where space allows. Each card shows its title, a short content preview, its update date, and a clear Open action. Cards stay readable in one column on narrow screens and in the original newest update first order.
* **AC-3**: The workspace has one prominent New note action for the active location. Local creation still opens `/notes/newNote`; Cloud creation opens the dedicated route from 0004 when that route exists. The storage location is stated near the list and action.
* **AC-4**: Navigation and list surfaces use the dark visual treatment. Text, selected state, focus state, and controls remain readable. Industrial details support orientation without covering or competing with note content.
* **AC-5**: Local loading and empty states remain clear. The Cloud list uses the loading, empty, request failure, retry, and Load more behavior from 0004. A failed next page keeps notes already shown.
* **AC-6**: The workspace works with keyboard and touch input. The active location is exposed to assistive technology, focus is visible, controls have useful names, and any motion respects reduced motion settings.
* **AC-7**: The refresh does not change note storage, ownership, validation, sorting, or API behavior. Local notes continue to come from the browser store. Cloud notes come only from the session scoped API in 0004.

## Options considered

### Option 1: Refresh the existing list pages

Keep `/notes` and the separate editor routes. Add a shared list frame, navigation, and visual treatment, then use it for the Cloud list when 0004 lands.

**Pros**: Preserves working note flows and gives Local and Cloud a consistent entry point.

**Cons**: The list and editor are separate views, so navigation between them still changes pages.

### Option 2: Combine list and editor on desktop

Place a note list beside a live editor on wide screens.

**Pros**: Switching between notes could take fewer page changes.

**Cons**: It changes editor behavior and draft handling beyond this scope, and reduces room for writing.

### Option 3: Replace the notes area at once

Rebuild Local and Cloud pages together around a new shell.

**Pros**: Allows one coordinated visual release.

**Cons**: Ties the working Local flow to Cloud work that is still in progress and increases regression risk.

## Decision

**Chosen option**: Option 1: Refresh the existing list pages.

Build one reusable workspace frame for the list pages by composing the installed shadcn `Card` and `Button` with native links and layout elements. Extend the existing shadcn components for needed styles instead of making replacement controls. Keep the existing two column cards and separate editor routes. Use the current app as the design source, with dark navigation and list surfaces. Apply the visual foundation from 0006.

## Rationale

The user can already create and manage Local notes. A focused change can improve orientation and visual consistency without changing storage or editing. The shared frame lets one complete Local path ship first, then gives the Cloud list the same structure when its API and page are ready. The combined editor layout remains an option for a later decision if there is evidence it improves writing.

## Feature design

**Data model sketch**: No new entity or migration. Local cards display the existing note `id`, `title`, `content`, and `updatedAt`. Cloud cards display the equivalent owned note values from 0004. The two collections stay separate.

**UI surface**:

| Surface | Content and action | Source |
| --- | --- | --- |
| `/notes` | Local heading, storage notice, New note action, note cards, list states | Browser note store through the existing Local hook |
| `/notes/cloud` | Cloud heading, account storage notice, New note action, note cards, paging and recovery states | Session scoped Cloud list from 0004 |
| Desktop navigation | Small persistent sidebar with Local and Cloud links | Fixed routes and current route |
| Mobile navigation | Local and Cloud tabs above the list | Fixed routes and current route |

The sidebar is part of the list workspace, not a new editor layout. On narrow screens the tabs and list stack vertically. Keep the existing title, content preview, and update date hierarchy within each card. Use the dark graphite surfaces and restrained accents from 0006. Build route links from the existing shadcn `Button` with `asChild` and `next/link`; keep status text in existing card or page surfaces. Fine rules, compact labels, and subtle inset or offset details may define panels, but do not add ornamental controls or false status indicators.

**State transitions**: Local list has loading, empty, and loaded states. Cloud list has loading, empty, loaded, loading next page, and page failed states as defined in 0004. Route navigation changes the active location; no new client state is stored for that choice.

**API surface**: No new endpoint. The Local list reads IndexedDB through the existing hook. The Cloud list uses only GET `/api/notes` from 0004. This spec does not change create, read, update, or delete endpoints.

**Value sourcing**:

| Displayed value or action | Source |
| --- | --- |
| Active Local or Cloud location | Current route |
| Local card title, preview, date, and target | Local note returned by the browser hook |
| Cloud card title, preview, date, and target | Owned note returned by the Cloud API from 0004 |
| Local and Cloud counts, if shown | Length of loaded Local list or Cloud response data; do not imply a total from one Cloud page |
| New note destination | Active location and fixed create routes from 0004 |
| Cloud availability for guests | Better Auth page guard and sign in flow from 0004 |

**Key invariants**:

* Local and Cloud labels always match the collection and create action shown.
* No decorative count or status is shown unless it comes from real state.
* A Cloud request failure never erases an already loaded page of notes.
* The refresh does not combine local and cloud note identities or change their storage rules.

**Security model**: The Local list remains available without a session and states that notes live in this browser. Cloud access follows the Better Auth session and owner filtering in 0004. The workspace does not accept a user ID to select Cloud data.

**Configuration required**: No new environment variables or services.

**Critical test scenarios**:

* Open `/notes` as a guest, create a Local note, return, and open its card. Check order, storage notice, and target, verifies **AC-1**, **AC-2**, **AC-3**, **AC-7**.
* Follow Cloud from the Local list as a guest, then as a signed in user. Check the active location and destination, verifies **AC-1**, **AC-3**, **AC-7**.
* View the Local and Cloud lists with no notes, while loading, and after a Cloud page failure. Retry without losing loaded cards, verifies **AC-5**.
* Navigate by keyboard and touch at desktop and mobile widths, with reduced motion enabled. Check labels, focus, selected state, and contrast, verifies **AC-4**, **AC-6**.

## Build plan

1. After the visual foundation in 0006 is built, compose the shared list frame from the existing shadcn controls and refresh `/notes` with dark navigation, dark list surfaces, the existing two column cards, real Local data, and working Local actions. This proves the full Local path, satisfies **AC-1**, **AC-2**, **AC-3**, **AC-4**, **AC-6**, **AC-7**.
2. Apply the same frame and card treatment to `/notes/cloud` when the Cloud list from 0004 is available. Preserve its session rule, paging, retry, and loaded data during failure, satisfies **AC-1**, **AC-3**, **AC-5**, **AC-6**, **AC-7**.
3. Check desktop and mobile layouts, empty and failure states, keyboard access, focus, contrast, and reduced motion across both locations, satisfies **AC-2**, **AC-4**, **AC-5**, **AC-6**.

## Consequences

**Positive**:

* The storage choice is visible throughout the list experience.
* The Local list can improve before Cloud CRUD is complete.
* The familiar cards and separate writing pages remain easy to use.

**Negative and tradeoffs**:

* Shared navigation needs both desktop and mobile forms.
* Dark cards and small technical labels need careful contrast and focus treatment.
* The Cloud version cannot be finished until 0004 provides its list page and API.

## Follow-up

* [ ] Specify the tactile visual foundation in scope item 4 before building this refresh, so final tokens and reusable controls are shared with later UI slices.
* [ ] Keep editor visual changes in the separate note editor refresh scope item.
