# BackLink

## Overview
A single navigational link that takes the user back to the previous page or a specified destination. Simpler than Breadcrumb (which shows full hierarchy) — this is a single contextual back affordance used on detail pages, within forms, and on sub-pages within flows. Sources: GOV.UK Design System (documented component), Australia GOLD `direction-links`.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `href` | `string` | No | — | Explicit destination URL. If omitted, triggers `window.history.back()` |
| `children` | `string \| ReactNode` | No | `'Back'` | Link text |
| `onClick` | `(e: MouseEvent) => void` | No | — | Optional click handler (called before navigation) |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Renders a chevron-left (`‹`) icon followed by link text
- When `href` provided: renders as `<a href="...">` 
- When `href` omitted: renders as `<button type="button">` styled as a link (so it functions without JS fallback issues)
- Positioned above the page `<h1>` heading in the standard page flow
- Does not render if `href` is omitted AND there is no browser history (i.e., `window.history.length <= 1`) — renders null in that case

### Interactions
- Click with `href`: standard link navigation
- Click without `href`: calls `window.history.back()`
- `onClick` callback fires before navigation in both cases; calling `e.preventDefault()` in `onClick` cancels navigation

### States
- **Default**: link/button with left chevron
- **Hover**: underline + color shift per USWDS link tokens
- **Focus**: visible focus ring
- **Not rendered**: no history and no href

### Accessibility
- When rendered as `<a>`: standard link semantics; `href` attribute present
- When rendered as `<button>`: `type="button"` prevents form submission; button role announced by screen readers
- Visible label must describe destination ("Back to search results" is better than "Back") — consumer responsibility via `children`
- Icon is `aria-hidden="true"`
- WCAG 2.1 AA: link text alone must be descriptive (no reliance on surrounding context)

### USWDS Conventions
- `usa-back-link` root class
- `usa-icon` for the chevron, sized to 1rem inline
- Sits in the flow before `<h1>`, not inside a `<nav>` landmark
- Top margin: `$spacing-2` above `<h1>`

## Test Scenarios (Given/When/Then)

**Scenario: Renders with href**
- Given: `<BackLink href="/search-results">Back to results</BackLink>`
- When: rendered
- Then: `<a href="/search-results">` with text "Back to results" and chevron icon

**Scenario: Renders as button without href**
- Given: `<BackLink />` with no href
- When: rendered (assuming history.length > 1)
- Then: `<button type="button">` with "Back" text and chevron

**Scenario: history.back() called when no href**
- Given: BackLink rendered without href; `window.history.back` spied
- When: user clicks the button
- Then: `window.history.back()` is called once

**Scenario: onClick fires before navigation**
- Given: BackLink with href="/prev"; onClick spy
- When: user clicks
- Then: onClick called; navigation to "/prev" follows

**Scenario: onClick can cancel navigation**
- Given: onClick calls `e.preventDefault()`; href="/prev"
- When: user clicks
- Then: navigation does NOT occur

**Scenario: Renders null when no history and no href**
- Given: `window.history.length === 1`; no href prop
- When: rendered
- Then: null returned; nothing in DOM

**Scenario: Custom label text**
- Given: `<BackLink href="/grants">Back to grants list</BackLink>`
- When: rendered
- Then: link text reads "Back to grants list"

**Scenario: Chevron icon is hidden from screen readers**
- Given: BackLink rendered
- When: accessibility tree inspected
- Then: chevron element has `aria-hidden="true"`; only text announced

**Scenario: Keyboard activation**
- Given: BackLink with href rendered and focused
- When: user presses Enter
- Then: navigation to href occurs

## Edge Cases
- Rendering inside a form: button variant must have `type="button"` to avoid accidental form submission
- Server-side rendering: `window.history.length` not available — render with href if provided; render null if no href (SSR-safe)
- `children` as ReactNode (not string): any non-string children rendered after icon; accessible name derived from text content
