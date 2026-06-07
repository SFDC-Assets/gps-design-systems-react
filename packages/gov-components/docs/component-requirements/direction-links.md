# DirectionLinks

## Overview
Navigation links for moving up, down, forward, or backward within a document or between related pages. More specific than `BackLink` (single back) — this component handles a pair or group of directional links, e.g. Previous / Next between document sections or Up / Down within a hierarchy. Sources: Australia GOLD `direction-links`.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `links` | `DirectionLink[]` | Yes | — | Array of directional links to render |
| `layout` | `'horizontal' \| 'vertical'` | No | `'horizontal'` | Arrangement of links |
| `className` | `string` | No | — | Additional CSS classes |

### DirectionLink type
```ts
{
  direction: 'prev' | 'next' | 'up' | 'down' | 'back';
  href: string;
  label: string;                  // e.g. "Previous: Introduction"
  sublabel?: string;              // Secondary line, e.g. section title
}
```

## Behavior Specifications

### Rendering
- Renders 1–4 directional links arranged per `layout`
- Each link: directional arrow icon + label + optional sublabel
- `prev` / `back`: left arrow; `next`: right arrow; `up`: upward arrow; `down`: downward arrow
- Typically placed at bottom of a page section or between paginated content blocks

### Interactions
- Each link is a standard `<a>` — click navigates to `href`
- No JS required

### States
- **Default**: all links rendered
- **Single link**: renders alone (no mirrored placeholder)

### Inputs
- `links` array: each entry must have a valid `href` and `label`
- `layout`: defaults to horizontal (prev on left, next on right)

### Events
- None beyond standard link click navigation

### Validation
- `direction` must be one of the allowed enum values; unknown values log console.warn
- `href` must be a non-empty string

### Accessibility
- Each `<a>` has a descriptive `aria-label` if `label` alone is ambiguous
- Arrow icons: `aria-hidden="true"`
- When `layout="horizontal"` with prev+next: prev link aligned left, next aligned right using flex `justify-content: space-between`
- WCAG 2.4.4: link purpose clear from label text alone

### USWDS Conventions
- Root: `usa-direction-links`
- Individual link: `usa-direction-links__link`
- Modifier: `usa-direction-links__link--prev`, `usa-direction-links__link--next`, etc.

## Test Scenarios (Given/When/Then)

**Scenario: Prev/Next pair renders**
- Given: two links `[{direction:'prev', href:'/ch1', label:'Chapter 1'}, {direction:'next', href:'/ch3', label:'Chapter 3'}]`
- When: rendered
- Then: left-arrow link to /ch1 and right-arrow link to /ch3 both visible

**Scenario: Single next link**
- Given: one link `{direction:'next', href:'/ch2', label:'Next chapter'}`
- When: rendered
- Then: one link with right arrow; no placeholder for missing prev

**Scenario: Icons are aria-hidden**
- Given: any DirectionLinks
- When: accessibility tree inspected
- Then: arrow icons have `aria-hidden="true"`

**Scenario: Sublabel renders**
- Given: link with `sublabel="Introduction to Benefits"`
- When: rendered
- Then: sublabel text visible below main label

**Scenario: Keyboard navigation**
- Given: DirectionLinks rendered
- When: user tabs to each link and presses Enter
- Then: navigation to respective href occurs

**Scenario: Unknown direction value**
- Given: `direction="sideways"` (invalid)
- When: component renders
- Then: console.warn fired; link still renders with generic chevron

**Scenario: Horizontal layout — flex space-between**
- Given: prev + next, `layout="horizontal"`
- When: rendered
- Then: prev link on left side; next link on right side of container

**Scenario: Vertical layout**
- Given: `layout="vertical"`
- When: rendered
- Then: links stacked vertically

## Edge Cases
- Single `up` link with no `down` companion: renders alone, no mirrored placeholder
- `label` very long: wraps within link without breaking layout
- All four directions provided: renders all four; consumer responsible for sensible layout
