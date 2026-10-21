# Landing page feature cards

The three feature cards on the home page now open in place. Selecting a card reveals more detail inside it and moves the cards below it down. Selecting another card closes the first one. Selecting the open card closes it.

## Why this interaction

The stack is already the feature section's main visual idea. Expanding within it keeps each explanation next to the preview that introduced it. Scrolling the selected card into view makes the page movement easier to follow. The existing entrance and hover motion remains for people who allow motion.

## How it works

The card id is the only state needed. `null` means that every card is closed.

```tsx
const [expandedFeature, setExpandedFeature] = useState<string | null>(null);
const isExpanded = expandedFeature === feature.id;

setExpandedFeature(isExpanded ? null : feature.id);
```

The summary has a native button that covers its full area. It announces the action and open state to assistive technology. The detail is a named region while it is visible.

```tsx
<button
  type="button"
  aria-expanded={isExpanded}
  aria-controls={isExpanded ? `${feature.id}-details` : undefined}
  aria-label={`${isExpanded ? "Close" : "Open"} details for ${feature.title}`}
  onClick={() => setExpandedFeature(isExpanded ? null : feature.id)}
/>
```

After a card opens, an effect scrolls it to the top of the visible area. Reduced motion uses immediate scrolling and skips the expansion and layout animations.

```tsx
document.getElementById(expandedFeature)?.scrollIntoView({
  behavior: prefersReducedMotion ? "auto" : "smooth",
  block: "start",
});
```

## Graphics

Each feature has a line diagram made from local markup and existing color tokens. Focus uses nested frames and a center point. Organization uses three note shapes. Speed uses horizontal lines and a forward arrow. The diagrams have `aria-hidden="true"` because the nearby text carries the meaning.

The graphics add no network request, image file, or dependency. They remain responsive within the card and the open detail area.

## Files and checks

The UI lives in `src/components/landingPage/hero.tsx`. The design decision is recorded in `docs/specs/0003-landing-feature-cards.md`.

Run ESLint on the component after changes. Check the three cards with mouse and keyboard at narrow and wide widths, and repeat with reduced motion enabled. The project wide type check currently has unrelated errors in the local notes code.
