# 0003 Landing feature cards

**Status**: In Progress
**Date**: 2026-10-02

## Summary

You can explore each landing page feature by opening its card in the existing stack. The selected card grows in place, moves the cards below it down, and scrolls into view. Abstract line diagrams add visual interest while keeping the current editorial style.

## Context

The landing page already has three stacked feature cards, entrance motion, hover lift, and a restrained dark palette. The cards currently provide only a short sentence and an icon. A larger detail area can explain each feature without sending you to another page.

## Requirements

**User stories**:

- As a visitor, I want to open a feature card so I can learn more without leaving the page.

**Acceptance criteria**:

- **AC-1**: Activating a card expands its detail inside the stack and pushes the following cards down. Only one card is open at a time. Activating the open card closes it.
- **AC-2**: Opening a card scrolls it into view. The scroll and expansion respect reduced motion settings.
- **AC-3**: Each card has a distinct abstract line diagram made with the existing visual tokens. Diagrams do not add redundant screen reader output.
- **AC-4**: Cards work with keyboard input and expose their open state. The existing entrance and hover motion remains for people who allow motion.

## Options considered

### Expand in place

The selected card gains a detail area and the stack reflows. This keeps the preview and its explanation together, but the page moves when a card opens.

### Scroll to a separate detail section

Each card links to a larger panel below the stack. This avoids stack reflow, but separates the detail from the selected card and adds another section to a short page.

## Decision

**Chosen option**: Expand in place.

Use one open card state in the existing client component. Keep the card heading and description visible, add a whole summary area activation target, and reveal one detail area within the selected card. Use CSS and the installed Motion library for the existing motion vocabulary. Build the graphics from local markup and theme tokens, with no image asset or new dependency.

## Rationale

The stack is already the main visual idea of the feature section. Opening a card in that stack makes the interaction understandable and lets the following cards move naturally. Local line diagrams fit the current palette and load immediately.

## Feature design

**State**: `expandedFeature` is a feature id or `null`. Opening a new id replaces the prior id. Closing the current id returns to `null`. State is local to this page and is not stored.

**Interface**: Each summary uses a native button with `aria-expanded` and `aria-controls`. The detail panel uses the matching id. Opening scrolls the selected card into view after the render. Reduced motion uses immediate scrolling and no expansion animation.

**Value sourcing**: Feature ids, titles, descriptions, detail copy, and diagram variants come from the local `features` array. The open id comes from the selected button. Motion preference comes from `useReducedMotion()`.

**Security model**: No new data, service, API, or permissions.

**Critical test scenarios**: Open first and second cards in sequence, then close the second, covering **AC-1**. Activate with Enter and Space and inspect announced state, covering **AC-4**. Repeat with reduced motion enabled, covering **AC-2**. Check diagrams at mobile and desktop sizes, covering **AC-3**.

## Build plan

1. Add local feature detail content and three line diagrams, satisfying **AC-3**.
2. Add accessible open state, in place detail, reflow, and scrolling, satisfying **AC-1**, **AC-2**, and **AC-4**.
3. Verify lint, responsive layout, and reduced motion behavior, satisfying **AC-2**, **AC-3**, and **AC-4**.

## Consequences

**Positive**: Visitors can inspect more detail without navigating away. The diagrams give each card a distinct visual identity.

**Tradeoff**: Opening a card changes the page height. Scrolling the open card into view keeps that movement understandable.
