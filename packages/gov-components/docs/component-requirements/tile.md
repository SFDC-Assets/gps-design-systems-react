# Tile

## Overview
A large interactive navigation tile where the entire surface is a single link. This is the **base unit** of the persona/category tile pattern — `PersonaSelector` composes multiple `Tile` instances in a managed grid.

> **Composition note:** Use `Tile` for a single standalone navigation tile. Use `PersonaSelector` when you need a managed grid of tiles with expand/collapse, mode switching (navigate vs. filter), and selection state. `PersonaSelector` renders each persona as a `Tile` (navigate mode) or a `Tile`-styled button (filter mode). Used for service category landing grids — each tile represents a category or service group the user can explore. Different from `Card`: a Card has body text, secondary CTAs, and optional image; a Tile has only an icon/pictogram + title + optional tag line, and the whole surface navigates. Sources: France DSFR `Tile` component. Applicable to homepage category grids on all 11 gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | `string` | Yes | — | Tile label (primary text) |
| `href` | `string` | Yes | — | Destination URL |
| `description` | `string` | No | — | Short supporting text below title |
| `icon` | `ReactNode` | No | — | Icon element (mutually exclusive with pictogram) |
| `pictogram` | `ReactNode` | No | — | Larger illustration (mutually exclusive with icon) |
| `tag` | `string` | No | — | Optional category label (small badge in corner) |
| `horizontal` | `boolean` | No | `false` | Renders icon/pictogram to the left of text |
| `disabled` | `boolean` | No | `false` | Prevents navigation; grayed out styling |
| `external` | `boolean` | No | `false` | If true, adds "(opens in new tab)" notice and target="_blank" |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Single `<a>` element — the entire tile is the link; no nested links or buttons
- Vertical layout (default): icon/pictogram centered above title
- Horizontal layout: icon/pictogram left of title + description
- `description`: renders below title; part of the link accessible name (or excluded via aria-hidden if redundant)
- `tag`: small `<span>` badge in top corner, outside the main link text
- `disabled`: renders as `<div>` with `aria-disabled="true"` and no `href`; pointer-events disabled

### Interactions
- Full tile surface is clickable as a link
- `external={true}`: `target="_blank" rel="noopener noreferrer"`; screen reader announces "opens in new tab"
- `disabled`: no click/keyboard interaction

### States
- **Default**: icon + title + optional description
- **Hover**: background tint + box shadow lift
- **Focus**: visible focus ring on entire tile
- **Active/pressed**: slight scale-down
- **Disabled**: gray styling; no hover/focus interaction

### Accessibility
- Rendered as `<a>`: title text is the accessible name
- If `description` adds unique context: include in accessible name or via `aria-describedby`
- `external` link: `aria-label="{title} (opens in a new tab)"` or adjacent visually-hidden span
- `disabled`: use `<div role="link" aria-disabled="true">` — not `<a>` (avoids disabled link issues)
- `tag`: `aria-label` on tile includes tag if meaningful (e.g. "Benefits (New)")
- Icon/pictogram: `aria-hidden="true"` — title provides accessible name
- Entire tile meets minimum 44×44px touch target
- WCAG 2.4.4: link purpose clear from tile title alone

### USWDS Conventions
- Root: `usa-tile`
- Link: `usa-tile__link` (stretches to fill tile via `::after` pseudo-element)
- Icon: `usa-tile__icon` (`aria-hidden="true"`)
- Body: `usa-tile__body`
- Title: `usa-tile__title`
- Description: `usa-tile__description`
- Tag: `usa-tag usa-tile__tag`
- Horizontal modifier: `usa-tile--horizontal`

## Test Scenarios (Given/When/Then)

**Scenario: Full tile is a link**
- Given: `<Tile title="Benefits" href="/benefits" />`
- When: DOM inspected
- Then: `<a href="/benefits">` contains all tile content; no nested `<a>` elements

**Scenario: Title is accessible name**
- Given: tile with title "Emergency Services"
- When: accessibility tree read
- Then: link announced as "Emergency Services"

**Scenario: Horizontal layout**
- Given: `horizontal={true}`, icon provided
- When: rendered
- Then: icon/pictogram positioned left of title+description; `usa-tile--horizontal` class present

**Scenario: Disabled tile is not a link**
- Given: `disabled={true}`
- When: DOM inspected
- Then: root element is `<div>` not `<a>`; `aria-disabled="true"` present; no href

**Scenario: External tile opens new tab**
- Given: `external={true}`, `href="https://external.gov"`
- When: rendered
- Then: link has `target="_blank"`; accessible name includes "opens in a new tab"

**Scenario: Tag renders in corner**
- Given: `tag="New"`
- When: rendered
- Then: "New" badge visible in tile; included in accessible name or link context

**Scenario: Icon is aria-hidden**
- Given: icon prop provided
- When: accessibility tree inspected
- Then: icon element has `aria-hidden="true"`

**Scenario: Hover styling**
- Given: tile in default state
- When: user hovers over tile
- Then: background tint and/or box shadow visible

**Scenario: Focus ring on entire tile**
- Given: tile in DOM
- When: user tabs to tile
- Then: visible focus ring on tile boundary

## Edge Cases
- Both `icon` and `pictogram` provided: `pictogram` takes precedence; log console.warn
- `title` very long (> 50 chars): title wraps within tile; tile height expands; grid layout accommodates
- Tile grid with mixed icon/no-icon tiles: tiles without icons should still align consistently in the grid
- `disabled` + `href` both provided: disabled takes precedence; href ignored
