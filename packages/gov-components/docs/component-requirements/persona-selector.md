# PersonaSelector

## Overview
A role/life-situation tile grid that routes users to services most relevant to their context. `PersonaSelector` composes `Tile` internally — each persona entry renders as a `Tile` in navigate mode, or a `Tile`-like `<button>` in filter mode.

> **Composition note:** Each persona in the grid is rendered using the `Tile` component (navigate mode) or a button with identical `Tile` styling (filter mode). `PersonaSelector` manages the expand/collapse state, the `maxVisible` truncation, and the `selectedId` filter state that `Tile` itself does not handle. Use standalone `Tile` for individual category navigation; use `PersonaSelector` when you need a managed, multi-item, expandable persona grid. Users self-identify their situation ("I am a...") by selecting a tile, which then filters or navigates to a curated set of services. The most effective citizen-centric navigation pattern for portals serving diverse audiences. Sources: Utah.gov ("I am: Self Employed, Parenting Teens, Moving to Utah..."), NY.gov Service Finder, USAJOBS hiring path self-identification. Applicable to Access Benefits, Constituent Self-Service, and Recruitment sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `heading` | `string` | No | `'I am a...'` | Prompt heading above tiles |
| `personas` | `Persona[]` | Yes | — | Available persona tiles |
| `maxVisible` | `number` | No | `6` | Tiles shown before "View more" (0 = show all) |
| `onSelect` | `(persona: Persona) => void` | No | — | Called when a tile is selected (for filter-mode) |
| `mode` | `'navigate' \| 'filter'` | No | `'navigate'` | navigate: clicking goes to persona.href; filter: fires onSelect |
| `selectedId` | `string` | No | — | Currently selected persona ID (filter mode) |
| `layout` | `'grid' \| 'list'` | No | `'grid'` | Grid tiles or horizontal list |
| `className` | `string` | No | — | Additional CSS classes |

### Persona type
```ts
{
  id: string;
  label: string;              // e.g. "Moving to Utah"
  href?: string;              // For navigate mode
  icon?: ReactNode;           // Optional icon or illustration
  description?: string;       // Tooltip or subtitle text
}
```

## Behavior Specifications

### Rendering
- Optional heading "I am a..." above grid
- Grid layout: responsive tiles (3-col desktop, 2-col tablet, 1-col mobile)
- Each tile: optional icon + label + optional description
- `maxVisible` tiles shown; remaining hidden behind "View more" button
- "View more" button expands to show all tiles; becomes "View less" to collapse
- In `filter` mode: selected tile has active/pressed visual state

### Interactions
- `navigate` mode: tile click navigates to `persona.href`; entire tile surface is a link
- `filter` mode: tile click fires `onSelect(persona)`; no navigation; tile shows selected state
- "View more" / "View less": toggle visibility of additional tiles; does NOT navigate or filter

### States
- **Default**: first `maxVisible` tiles visible; "View more" button if more available
- **Expanded**: all tiles visible; "View less" button
- **Selected** (filter mode): selected tile highlighted with active styling

### Accessibility
- Heading: appropriate level (configurable via `headingLevel` prop)
- Grid: `<ul>` with `<li>` per tile
- Navigate mode — each tile is `<a>`: full tile surface clickable; text is accessible name
- Filter mode — each tile is `<button type="button">`: `aria-pressed="true"` when selected
- Icon: `aria-hidden="true"` — label provides accessible name
- "View more" button: `aria-expanded="false|true"`, `aria-controls` pointing to tile container ID
- WCAG 2.5.3: tile label matches visible text; no click-target smaller than 44×44px

### USWDS Conventions
- Root: `usa-persona-selector`
- Grid: `usa-card-group` modified for persona tiles
- Tile: `usa-card usa-card--persona` (full-card link variant)
- Active tile: `usa-card--selected`
- "View more": `usa-button--unstyled usa-persona-selector__expand`

## Test Scenarios (Given/When/Then)

**Scenario: Navigate mode — tile click navigates**
- Given: `mode="navigate"`, persona with `href="/moving"`, label "Moving to Utah"
- When: user clicks tile
- Then: navigation to "/moving" occurs; `onSelect` not called

**Scenario: Filter mode — tile fires onSelect**
- Given: `mode="filter"`, `onSelect` spy; persona "Moving to Utah"
- When: user clicks tile
- Then: `onSelect` called with the persona object; no navigation

**Scenario: Selected state in filter mode**
- Given: `mode="filter"`, `selectedId="moving"`; persona with `id="moving"`
- When: rendered
- Then: "Moving to Utah" tile has active/selected styling; `aria-pressed="true"`

**Scenario: View more shows hidden tiles**
- Given: `maxVisible={4}`; 7 personas provided
- When: user clicks "View more"
- Then: all 7 tiles visible; "View more" becomes "View less"

**Scenario: View less hides extra tiles**
- Given: all tiles visible
- When: user clicks "View less"
- Then: only first 4 tiles visible; "View more" returns

**Scenario: All tiles shown when maxVisible=0**
- Given: `maxVisible={0}`
- When: rendered
- Then: all tiles shown; no "View more" button

**Scenario: Icon is aria-hidden**
- Given: persona with icon provided
- When: accessibility tree inspected
- Then: icon has `aria-hidden="true"`; label provides accessible name

**Scenario: Navigate mode — tiles are links**
- Given: `mode="navigate"`, personas with hrefs
- When: DOM inspected
- Then: each tile is an `<a>` element

**Scenario: Filter mode — tiles are buttons**
- Given: `mode="filter"`, personas without hrefs
- When: DOM inspected
- Then: each tile is a `<button type="button">` element

## Edge Cases
- `navigate` mode with no `href` on a persona: tile renders but clicking does nothing; log console.warn
- All `maxVisible` and more tiles visible from start: "View more" not rendered
- Single persona: grid renders with one tile; no "View more"
- Long persona labels (> 30 chars): text wraps within tile; tile does not overflow grid
