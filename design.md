# Tactile visual foundation

**Source:** Current app UI, scope items 4 to 8, and spec [0006](docs/specs/0006-tactile-visual-foundation.md).

## Character

Monochrome is a quiet writing tool with cool graphite surfaces. Fine seams, square controls, and compact technical labels give it a tactile hardware feel. Content has room to breathe. Lavender and periwinkle show an action or state, not decoration. The landing hero pairs product-first copy with a preview of the local note editor.

## Build mandate

Use this system on screens that opt in with `data-ui="tactile"`. Keep the existing page structure and real behavior while adopting it. The first path is `/notes` to `/notes/newNote` and back. The landing hero remains outside the opt in wrapper. Use the installed shadcn `Button`, `Input`, `Textarea`, `Card`, and `Label`; extend their styles rather than replacing them. Compose route links from `next/link` and existing button styles. Render loading and errors as semantic text inside existing surfaces.

Tailwind exposes the semantic `--ui-*` colors as `ui-*` utilities and provides a `tactile:` variant for controls inside the opted in screen. Keep control states in the installed shadcn primitives and page composition in page utility classes. The global stylesheet holds tokens and reduced motion behavior, without broad `data-slot` control overrides.

## Tokens

`src/app/globals.css` is the source of truth for token values. The `--ui-*` variables under `[data-ui="tactile"]` supply the adopted screens. The current global theme variables remain unchanged.

| Role | Token | Starting value |
| --- | --- | --- |
| Canvas | `--ui-canvas` | `oklch(0.16 0.015 270)` |
| Navigation | `--ui-navigation` | `oklch(0.14 0.015 270)` |
| Panel | `--ui-panel` | `oklch(0.20 0.018 270)` |
| Raised | `--ui-raised` | `oklch(0.22 0.018 270)` |
| Inset | `--ui-inset` | `oklch(0.18 0.015 270)` |
| Primary text | `--ui-text` | `oklch(0.96 0.01 270)` |
| Secondary text | `--ui-text-muted` | `oklch(0.72 0.015 270)` |
| Decorative seam | `--ui-line` | `oklch(0.30 0.015 270)` |
| Control boundary | `--ui-control-line` | `oklch(0.55 0.015 270)` |
| Primary action | `--ui-action` | `oklch(0.77 0.12 275)` |
| Focus and selected | `--ui-focus` | `oklch(0.80 0.10 275)` |
| Error | `--ui-error` | `oklch(0.68 0.18 25)` |

Use the existing four pixel spacing grid. Related controls use an eight pixel gap, sections use a 32 pixel gap, and cards use 16 pixel padding on narrow screens or 24 pixels on wider screens. Corners stay square and panels have no shadow.

## Typography

IBM Plex Sans carries body and form text at 16 pixels with 1.5 line height. Space Grotesk carries sentence case headings: page titles at 32 pixels on narrow screens and 40 pixels on wider screens, section titles at 24 pixels, and card titles at 18 pixels. Geist Mono carries short uppercase labels and metadata at no less than 12 pixels with 0.1 em letter spacing. Existing fonts are loaded in `src/app/layout.tsx`.

## Component and usage rules

* Use the existing shadcn button variants. Default is the primary action, secondary or outline is supporting action, ghost is quiet action, and destructive is reserved for destructive action.
* Inputs and text areas have dark inset surfaces, a visible boundary, a clear label, and a two pixel focus outline with two pixel offset. Link validation text through `aria-describedby` and expose `aria-invalid`.
* Cards use panel surfaces and fine seams. Only show selected styling when the owning screen provides a real selected state.
* Navigation uses links and `aria-current="page"`. A mobile route switch can look like tabs while remaining links with native link keyboard behavior.
* Loading and saved updates use `role="status"`. New errors use `role="alert"`. Show words as well as color and avoid repeated announcements.
* Disabled overrides hover and press. Error treatment remains visible during focus. Focus remains visible over selected and hover states.
* Add no invented counts, identifiers, saved indicators, controls, or navigation targets. Use no glow, faux metal texture, or large hazard pattern.

## Responsive behavior

Support narrow and wide screens with the existing Tailwind breakpoints. Actionable targets are at least 44 by 44 pixels. Keep body text readable and avoid horizontal overflow at 390 pixels. Use a single column for note cards on narrow screens and the current two column layout where space allows.

## Motion and accessibility

Use a 160 ms ease out transition for small feedback. Remove movement and transition delay under reduced motion while keeping state visible. Check ordinary text against its rendered surface at 4.5:1 and meaningful boundaries, icons, focus, and large text at 3:1. Check translucent combinations after compositing. Decorative seams and disabled controls are outside those numeric targets. Error and status meaning must never depend on color alone.
