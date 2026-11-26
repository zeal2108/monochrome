# 0006. Tactile visual foundation

**Date**: 2026-11-12
**Status**: Accepted

## Summary

The app will use one dark visual system built from its current colors, fonts, and shared controls. Cool graphite surfaces, clear type, fine panel edges, and brief feedback give the interface a tactile feel while keeping the writing tool quiet. This foundation supplies the rules for the notes workspace and later screen refreshes without redesigning the landing hero.

## Context

The app already forces dark mode in `src/app/layout.tsx` and has color variables in `src/app/globals.css`. Shared buttons, cards, and fields exist, but screens combine different spacing, labels, focus treatments, and decorative effects. Without one set of rules, the planned notes, editor, and account refreshes would make separate choices and drift apart.

You want a tactile hardware and deconstructed industrial feel with a minimal, useful atmosphere. You chose the current app UI and scope as the design source. The generated inspiration image is not a design source. You also chose dark surfaces everywhere, cool graphite close to the current palette, subtle industrial details on controls and edges, existing fonts, and small lavender accents only for active, focus, and primary action states. The landing hero stays as it is, apart from the separately scoped feature section touch ups.

## Requirements

**User stories**:

* As a writer, I want the interface to feel consistent and quiet so I can focus on my notes.
* As a person using keyboard, touch, or reduced motion settings, I want controls and state changes to remain clear.

**Acceptance criteria**:

* **AC-1**: A root `design.md` records the reusable color roles, font roles, spacing, edges, control states, motion, and accessibility rules. The implemented shared tokens match that document.
* **AC-2**: Surfaces that adopt the foundation use a cool graphite dark hierarchy. Navigation, lists, cards, forms, and writing areas remain dark. On adopted surfaces, ordinary text has at least 4.5:1 contrast and large text, meaningful icons, focus indicators, and necessary control boundaries have at least 3:1 contrast after transparency is applied. Disabled controls and decorative seams are exempt from these numeric targets.
* **AC-3**: On adopted surfaces, IBM Plex Sans remains the body font, Space Grotesk remains the heading font, and Geist Mono remains the metadata font. Content uses sentence case. Small uppercase text is reserved for short labels and stays at 12 px or larger.
* **AC-4**: The installed shadcn buttons, inputs, text areas, and cards, plus links and semantic status text composed from them, have consistent default, hover, focus, active or selected, disabled, and error states where relevant. Their state comes from native element state or explicit values supplied by the owning screen. Lavender or periwinkle marks active, focus, and primary action states rather than decoration.
* **AC-5**: Fine rules, seams, inset fields, and small alignment marks may add tactile detail at panel edges. They never obscure text, suggest a control that does not work, or require an image asset or new package.
* **AC-6**: On adopted surfaces, interaction motion is brief and limited to feedback or state changes. Reduced motion settings remove nonessential transforms and animation while preserving state clarity.
* **AC-7**: On adopted surfaces, shared controls remain usable at desktop and mobile sizes. Keyboard focus is visible, actionable controls have a target at least 44 by 44 px, and errors and status messages are not conveyed by color alone.
* **AC-8**: The landing hero, its composition, and its behavior remain unchanged by this foundation. Existing note storage, authentication, and API behavior are unchanged.

## Options considered

### Option 1: Evolve the current tokens and shared controls

Add clear semantic roles to the existing dark palette and bring the shared controls into one system, then let each screen adopt them in its own slice.

**Pros**: Reuses working UI code and keeps the transition small.

**Cons**: Old screen level classes may coexist with the new rules until later slices are complete.

### Option 2: Add a parallel visual system

Build separate theme classes and new controls, then move each screen across gradually.

**Pros**: Each screen can switch without affecting older screens.

**Cons**: Two control systems and color maps would need maintenance during the transition.

### Option 3: Replace global styling at once

Rewrite global colors and controls in one pass so every route changes together.

**Pros**: The app could become visually consistent in one release.

**Cons**: A broad style change could alter the landing hero and existing forms before their screens are reviewed.

## Decision

**Chosen option**: Option 1: Evolve the current tokens and shared controls.

Keep the current dark mode and installed UI stack. Define the system in `design.md`, add semantic variables for adopted screens in `src/app/globals.css`, and extend the installed shadcn components in `src/components/ui` to read those variables inside the adopted screen wrapper. Compose navigation with existing link and button patterns, and render status with semantic text inside existing surfaces. Do not write replacement controls or a new component system. If a genuinely missing primitive is needed later, add and adapt its shadcn version. Keep current global token values unchanged so the landing hero does not change. Adopt the new rules one screen at a time. Do not add a theme toggle, new font, component library, image asset, or decorative brand motif in this foundation.

## Rationale

The current app already has the palette and type families needed for this direction. Its gaps are inconsistent roles and states, not missing technology. An additive token layer can make the next workspace build precise while keeping the current landing hero stable. A parallel system would add upkeep, and a global replacement would couple this foundation to every unfinished screen.

## Feature design

**Data model sketch**: No database or browser storage change. The design contract is a versioned project file, `design.md`, and CSS variables used by shared controls. There is no new persistence relationship.

**Visual tokens**:

| Role and variable | Exact starting value and use |
| --- | --- |
| Canvas `--ui-canvas` | `oklch(0.16 0.015 270)`, main surface and writing area |
| Navigation `--ui-navigation` | `oklch(0.14 0.015 270)`, navigation rail or header |
| Panel `--ui-panel` | `oklch(0.20 0.018 270)`, cards and form panels |
| Raised `--ui-raised` | `oklch(0.22 0.018 270)`, hover or raised control surface |
| Inset `--ui-inset` | `oklch(0.18 0.015 270)`, editable field interior |
| Primary text `--ui-text` | `oklch(0.96 0.01 270)` |
| Secondary text `--ui-text-muted` | `oklch(0.72 0.015 270)` |
| Decorative seam `--ui-line` | `oklch(0.30 0.015 270)`, never the sole meaningful boundary |
| Necessary boundary `--ui-control-line` | `oklch(0.55 0.015 270)`, meaningful field and control edges |
| Primary action `--ui-action` | `oklch(0.77 0.12 275)`, current dark primary |
| Selected and focus `--ui-focus` | `oklch(0.80 0.10 275)`, current periwinkle |
| Error `--ui-error` | `oklch(0.68 0.18 25)`, current dark destructive |

These are the initial implementation values, not a palette to reinterpret during the build. Define them under a `data-ui="tactile"` screen wrapper. Shared primitives read these roles inside that wrapper and keep their present styling elsewhere. Keep the current global `--background`, `--foreground`, `--primary`, `--border`, and font variables unchanged. `design.md` records the values and pairings. Use the existing four pixel Tailwind spacing grid. Use 8 px between related controls, 32 px between content sections, and card padding of 16 px on narrow screens or 24 px on wider screens. Use square corners by default, one pixel seams, and no box shadow. Avoid glow, faux metal textures, large hazard patterns, and decorative text that competes with content.

Check contrast on the actual rendered pairings: primary and secondary text on canvas, navigation, panel, and inset surfaces; primary action text on its fill; error text on its surface; focus ring against each adjacent surface; and meaningful control borders against their surface. Measure after opacity or overlay effects. Decorative seams may be fainter. Disabled controls may use lower contrast but must remain visibly unavailable and must never be the only way to explain an unavailable action.

**Typography roles**:

| Role | Font and treatment |
| --- | --- |
| Reading and form text | IBM Plex Sans, 16 px, weight 400, line height 1.5, sentence case |
| Page heading | Space Grotesk, 32 px on narrow screens or 40 px on wider screens, weight 600, line height 1.1, sentence case |
| Section heading | Space Grotesk, 24 px, weight 600, line height 1.2, sentence case |
| Card heading | Space Grotesk, 18 px, weight 600, line height 1.3, sentence case |
| Short labels, counters, and status metadata | Geist Mono, 12 px, weight 500, line height 1.3, letter spacing 0.1 em, uppercase only when short |

Use the same roles on notes, editor, and account screens. Do not turn note titles or user content into uppercase labels. The landing hero may keep its current display treatment.

**Component contract**:

| Shared control | Required states and visual rule |
| --- | --- |
| Button | Extend the existing shadcn `Button` variants. Use `default` for primary, `secondary` or `outline` for secondary, `ghost` for quiet, and `destructive` for destructive intent. Native disabled and pressed state or caller supplied pending state determine its appearance. Pending actions retain a text label and use `aria-busy` where appropriate. Minimum height is 44 px inside the adopted wrapper. |
| Input and text area | Existing `Input` and `Textarea` use a visible 1 px boundary and a 2 px focus ring with 2 px offset. Caller supplied validation sets `aria-invalid`, error text, and `aria-describedby` linking the field to that text. The error edge remains visible while the focus ring remains visible too. |
| Card | Existing `Card` uses panel color, a fine seam, and specified padding. Selected state is only available when the owning screen passes an explicit selected value and the card is interactive. |
| Navigation link | Compose `next/link` with the existing shadcn `Button` using `asChild`, or apply its existing variant styles to a native link. The owning screen supplies the current route; use `aria-current="page"`, a text or edge marker, and a focus ring. Mobile navigation may look like tabs but remains route links with native link keyboard behavior, not ARIA tabs. Do not create a separate navigation primitive. |
| Status message | Use semantic text within the existing shadcn `Card` or page surface, with shared token classes. The owning screen supplies loading, saved, error, or empty copy. Changed nonurgent status uses `role="status"` with polite announcements. New errors use `role="alert"`; do not remount or repeat unchanged announcements. Do not create a status component from scratch. |

Extend the existing shadcn UI components and use the `cn` helper already established by `AGENTS.md`. Interactive controls use native elements where possible. Decorative marks are hidden from assistive technology. Keep page layout decisions in their own screen specs, including [0005](0005-notes-workspace-refresh.md).

**State precedence**: Disabled overrides hover and press. Invalid keeps its error text and edge even when focused. Focus remains visible over selected or hovered styling. Selected persists after hover ends. Do not use `aria-selected` for route links or static cards.

**Motion**: Use a 160 ms ease out transition for hover, focus, press, and panel state changes. No continuous motion in the writing area. With reduced motion enabled, set movement and transition duration to zero while keeping immediate color, edge, or text feedback.

**API surface**: None. This foundation changes presentation only.

**Value sourcing**:

| Displayed value or state | Source |
| --- | --- |
| Surface and text colors | Exact `--ui-*` values in this spec, implemented under the adopted screen wrapper in `src/app/globals.css` and documented in `design.md` |
| Type family and role | Existing fonts loaded in `src/app/layout.tsx`, documented in `design.md` |
| Active navigation state | Current route supplied by the screen that uses the navigation item |
| Selected card state | Explicit selection supplied by the owning screen, only when cards are interactive |
| Disabled, pressed, pending, and invalid states | Native element state or explicit pending and validation values supplied by the owning screen |
| Loading, saved, error, or empty message | Real state from the screen or existing data hook, never the visual primitive itself |
| Reduced motion | User device preference through CSS or the installed Motion helper |

**Key invariants**:

* A light panel is not introduced into refreshed app screens. The dark hierarchy must still distinguish the writing area, list, navigation, and controls.
* Lavender and periwinkle carry function. A decoration must use neutral tones.
* A visual primitive never creates fake data, counts, saved states, or navigation destinations.
* Global token values remain unchanged. The landing hero and its existing typography, decorative accent, and motion are outside this foundation. Any later feature card adjustment stays in its separate scope item.

**Security model**: No access rules change. Status and navigation primitives display state provided by their owning screen and do not infer sessions or ownership.

**Configuration required**: No new environment variables or services.

**Critical test scenarios**:

* Use `/notes`, then `/notes/newNote`, then return to `/notes` as the pilot path. Exercise the card, primary button, input, and text area at 390 px and 1280 px widths. Check role consistency, dark hierarchy, and type sizes, verifies **AC-1**, **AC-2**, **AC-3**, **AC-4**, **AC-7**.
* Use keyboard and touch on primary, quiet, disabled, selected, and invalid control examples in the pilot or shared component review. Check text or icons plus focus and error cues. Check the existing login form for a shared field regression, verifies **AC-4**, **AC-7**.
* Enable reduced motion and repeat hover, press, and state changes. Check that feedback remains clear without movement, verifies **AC-6**.
* Compare the landing hero before and after the foundation, and exercise note and auth actions. Check the hero and behavior remain stable, verifies **AC-5**, **AC-8**.

## Build plan

- [x] Write root `design.md` and add the scoped semantic dark roles with the exact values above. Apply them to the existing `/notes` to `/notes/newNote` to `/notes` path through shared button, field, text area, and card primitives without changing either page layout, satisfies **AC-1**, **AC-2**, **AC-3**, **AC-4**, **AC-8**.
- [x] Complete states by extending the installed shadcn `Button`, `Input`, `Textarea`, and `Card`. Compose route links and status text from these and native elements. Use subtle edges and short motion, with reduced motion rules, satisfies **AC-4**, **AC-5**, **AC-6**, **AC-7**.
- [x] Check contrast, font sizes, keyboard focus, touch use, mobile layout, reduced motion, and the unchanged landing hero. Resolve any visual regression in the shared primitives before screen refreshes adopt them, satisfies **AC-1**, **AC-2**, **AC-3**, **AC-5**, **AC-6**, **AC-7**, **AC-8**.

## Consequences

**Positive**:

* Later screen work can use one concrete visual contract.
* Existing colors, fonts, and UI primitives remain useful.
* Dark surfaces and state cues can be checked consistently.

**Negative and tradeoffs**:

* Older screen classes will coexist with new semantic roles until their planned refreshes land.
* Contrast on small labels and muted panels needs active checking.
* Shared primitive changes can affect several routes, so the hero and forms need regression review.

## Follow-up

* [ ] Apply this foundation to the notes workspace in spec 0005, then the separately scoped editor and account screens.
* [ ] Keep landing changes within the feature section touch ups scope item.
