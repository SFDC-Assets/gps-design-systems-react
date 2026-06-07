# Spinner

## Overview
A loading animation indicating that a process is underway and the interface is not yet ready for interaction. Used for page section loads, form submission feedback, search results fetching, and any async operation. Sources: Netherlands NL, UAE Design System, Australia GOLD, VA.gov loading patterns. Replaces the `myLoadingScreen` LWC in the GOV_IDO_AI_TEST org.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `label` | `string` | No | `'Loading...'` | Screen reader text describing what is loading |
| `size` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Visual size of the spinner animation |
| `center` | `boolean` | No | `false` | Centers the spinner horizontally in its container |
| `overlay` | `boolean` | No | `false` | Renders spinner over a semi-transparent overlay covering the parent element |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Animated circular spinning indicator (CSS animation — not a GIF)
- `label` rendered as visually-hidden text for screen readers
- `center={true}`: wrapped in a flex container to center in parent
- `overlay={true}`: parent element gets `position:relative`; spinner + dimmed overlay covers it

### Interactions
- None — display only
- When overlay mode: pointer events on underlying content are disabled

### States
- **Default**: spinning animation continuous
- **Overlay mode**: parent content dimmed; spinner centered over it

### Accessibility
- Root: `<div role="status" aria-label="{label}">` — `role="status"` causes polite screen reader announcement when spinner appears
- The animated SVG/CSS element: `aria-hidden="true"` — the `role="status"` container provides the announcement
- `aria-label` reflects what is loading (not just "Loading" — "Loading search results" is better; consumer provides via `label` prop)
- When spinner disappears (async completes): a complementary `aria-live="polite"` announcement of completion should come from the parent (e.g. "12 results found") — Spinner itself does not manage this
- WCAG 2.3.1: animation does not flash more than 3 times per second
- WCAG 2.2.2: animation respects `prefers-reduced-motion`; when set, replace with static indicator or reduce animation

### USWDS Conventions
- Root: `usa-spinner`
- Size modifiers: `usa-spinner--sm`, `usa-spinner--lg`
- Animation: CSS `@keyframes` rotate 360deg; honors `@media (prefers-reduced-motion)`
- Overlay: `usa-spinner-overlay` wrapper with `position:absolute inset:0`

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `<Spinner />`
- When: rendered
- Then: spinning animation visible; sr-only "Loading..." text present; `role="status"` on root

**Scenario: Custom label**
- Given: `label="Loading search results"`
- When: rendered
- Then: `aria-label="Loading search results"` on root; that text is in the accessibility tree

**Scenario: Size sm**
- Given: `size="sm"`
- When: rendered
- Then: `usa-spinner--sm` class applied; visually smaller animation

**Scenario: Center prop centers in container**
- Given: `center={true}`
- When: rendered
- Then: spinner wrapped in flex container with justify-content:center

**Scenario: Overlay mode**
- Given: `overlay={true}` inside a positioned parent
- When: rendered
- Then: semi-transparent overlay covers parent; spinner centered over overlay; pointer events on parent content disabled

**Scenario: Respects prefers-reduced-motion**
- Given: `@media (prefers-reduced-motion: reduce)` active
- When: spinner rendered
- Then: rotation animation paused or replaced with static indicator

**Scenario: Animation does not flash**
- Given: Spinner in default state
- When: animation observed
- Then: rotation is continuous; no flashing; safe for users with photosensitivity

**Scenario: role="status" for polite announcement**
- Given: Spinner mounts
- When: accessibility tree updated
- Then: "Loading..." announced via polite live region (not assertive)

## Edge Cases
- Multiple Spinners on same page: each has independent `role="status"` — each announces; consider only one prominent spinner if multiple would be noisy
- Spinner inside a button: valid (button loading state); `label` should be "Processing" or similar
- `overlay={true}` on `position:static` parent: component adds `position:relative` to parent via ref (document this side effect)
