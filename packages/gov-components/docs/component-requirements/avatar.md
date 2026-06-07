# Avatar

## Overview
A small visual representation of a user identity — a profile photo, an illustration, or initials-based placeholder. Used in authenticated portal dashboards, navigation headers (showing the logged-in user), comment threads, and case management views showing caseworker or applicant identity. Sources: Netherlands NL Design System `avatar`, UAE Design System.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `name` | `string` | Yes | — | Full name of the person (used for initials fallback and aria-label) |
| `src` | `string` | No | — | URL of profile photo |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | No | `'md'` | Avatar diameter (xs=24px, sm=32px, md=40px, lg=56px) |
| `shape` | `'circle' \| 'square'` | No | `'circle'` | Avatar shape |
| `href` | `string` | No | — | If provided, wraps avatar in a link |
| `linkLabel` | `string` | No | — | Accessible label for the link (e.g. "View Jane's profile") |
| `online` | `boolean` | No | — | Show online status indicator dot |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- If `src` provided: `<img>` with `name` as alt text (if standalone); decorative if name is visible adjacent
- If `src` not provided or fails to load: initials-based placeholder — first letter of first and last name, e.g. "JS" for "Jane Smith"
- Initials background: derived from name hash for consistent color assignment
- `online={true}`: small green dot in bottom-right corner
- `href` provided: avatar wrapped in `<a>` with `aria-label={linkLabel || name}`

### Inputs
- `name`: used for initials extraction (up to 2 initials: first char of first word + first char of last word)
- `src` load failure: automatically falls back to initials display

### Events
- If linked: standard link click navigation
- No custom events

### Expected Reactions
- `src` 404 → `onError` on img → initials fallback renders
- `name="Jane Smith"` → initials "JS"
- `name="Jane"` (single word) → initial "J"

### Validation
- `name` must be non-empty (TypeScript enforced)

### Accessibility
- Standalone avatar (not linked): `<img alt="{name}">` if photo; `<span aria-label="{name}">` for initials
- Adjacent to name text: `alt=""` on photo; `aria-hidden="true"` on initials span — the visible name provides the accessible label
- Linked avatar: `<a aria-label="{linkLabel || 'View {name} profile'}">` — link provides accessible name; img/initials inside are decorative
- Online indicator: `<span class="usa-sr-only">({name} is online)</span>` when `online={true}`
- WCAG 1.1.1: all non-decorative avatar images have alt text

### USWDS Conventions
- Root: `usa-avatar`
- Image: `usa-avatar__img`
- Initials: `usa-avatar__initials` — centered text in colored circle/square
- Online dot: `usa-avatar__online-indicator`
- Size modifiers: `usa-avatar--sm`, `usa-avatar--lg`
- Link wrapper: `usa-avatar__link`

## Test Scenarios (Given/When/Then)

**Scenario: Photo renders with name as alt**
- Given: `src="/profile.jpg"`, `name="Jane Smith"`, no adjacent name text
- When: rendered
- Then: `<img alt="Jane Smith">` in DOM

**Scenario: Initials fallback when no src**
- Given: `name="Jane Smith"`, no `src`
- When: rendered
- Then: "JS" initials displayed in colored circle; no `<img>`

**Scenario: Single-word name uses one initial**
- Given: `name="Mateo"`, no `src`
- When: rendered
- Then: "M" initial displayed

**Scenario: Image 404 falls back to initials**
- Given: `src="/broken.jpg"`, `name="Bob Jones"`
- When: image fails to load
- Then: "BJ" initials render; no broken-image icon

**Scenario: Linked avatar wraps in anchor**
- Given: `href="/profile/123"`, `name="Jane Smith"`
- When: rendered
- Then: `<a href="/profile/123">` wraps avatar; `aria-label="Jane Smith"` or `linkLabel` value

**Scenario: Online indicator**
- Given: `online={true}`, `name="Jane Smith"`
- When: rendered
- Then: green dot visible; sr-only text "Jane Smith is online"

**Scenario: Decorative when adjacent to name**
- Given: avatar + visible "Jane Smith" text adjacent
- When: rendered
- Then: img `alt=""` (consumer sets; component does not auto-detect adjacency)

**Scenario: Size prop changes diameter**
- Given: `size="lg"`
- When: rendered
- Then: `usa-avatar--lg` class applied; 56px diameter

## Edge Cases
- `name` with 3+ words: use first and last word initials (e.g. "Mary Jo Smith" → "MS")
- Very long name: initials still just 1–2 chars; no truncation issues
- `src` as a data URL: renders as standard `<img>`; fallback not triggered
