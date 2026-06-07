# ResultsBar

## Overview
A standardized bar displayed above a list of search results, showing the result count, sort controls, and optionally a view toggle (list/grid). Always used together with `FiltersPanel` on search results pages — `ResultsBar` handles results *output and secondary controls*, `FiltersPanel` handles filter *input*.

> **Integration note:** On a search results page, render `FiltersPanel` + `ResultsBar` + results list together. They are complementary, not overlapping. `FiltersPanel` manages what results to show; `ResultsBar` shows how many are showing and how to sort/view them. See `filters-panel.md` for the counterpart spec. Provides users with context about what they're seeing and controls to refine the presentation. Sources: NSW Design System `results-bar`, NY.gov programs directory. Used on any page displaying a filtered/searched list across all 11 gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `totalResults` | `number` | Yes | — | Total matching results |
| `startIndex` | `number` | Yes | — | First result shown (1-indexed) |
| `endIndex` | `number` | Yes | — | Last result shown |
| `sortOptions` | `Array<{value: string, label: string}>` | No | — | Sort options; if omitted, sort control hidden |
| `currentSort` | `string` | No | — | Currently selected sort value |
| `onSortChange` | `(value: string) => void` | No | — | Called when sort changes |
| `viewOptions` | `Array<'list' \| 'grid'>` | No | — | Available view modes; if omitted, view toggle hidden |
| `currentView` | `'list' \| 'grid'` | No | `'list'` | Active view mode |
| `onViewChange` | `(view: 'list' \| 'grid') => void` | No | — | Called when view mode changes |
| `itemLabel` | `string` | No | `'results'` | Label for items (e.g. "grants", "providers", "jobs") |
| `loading` | `boolean` | No | `false` | Skeleton state while results load |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Left: result count text — "Showing [startIndex]–[endIndex] of [totalResults] [itemLabel]"
- Right: sort select (if `sortOptions` provided) + view toggle buttons (if `viewOptions` provided)
- When `loading={true}`: skeleton shimmer in place of count text and controls

### Interactions
- Sort select: `onSortChange(newValue)` called immediately on change
- View toggle: `onViewChange('grid' | 'list')` called on button click
- No form submission — all controls fire callbacks directly

### States
- **Default**: result count + controls
- **Loading**: skeleton shimmer
- **Single result**: "Showing 1–1 of 1 result" (singular)
- **No results**: "Showing 0 results" — sort and view controls optionally hidden

### Accessibility
- Result count: wrapped in `<p>` with `aria-live="polite" aria-atomic="true"` — announced when count updates after filter change
- Sort select: `<label>` + `<select>` with label "Sort by"
- View toggle: `<div role="group" aria-label="View as">` with two `<button aria-pressed>` buttons
- List view button: `aria-label="List view"` + list icon; `aria-pressed="true"` when active
- Grid view button: `aria-label="Grid view"` + grid icon; `aria-pressed="true"` when active
- Loading state: `aria-busy="true"` on the result count region
- WCAG 2.4.6: count text provides descriptive page context

### USWDS Conventions
- Root: `usa-results-bar`
- Count: `usa-results-bar__count`
- Controls: `usa-results-bar__controls`
- Sort: `usa-select usa-results-bar__sort`
- View toggle: `usa-button-group usa-button-group--segmented`

## Test Scenarios (Given/When/Then)

**Scenario: Standard count display**
- Given: `totalResults={247}`, `startIndex={1}`, `endIndex={10}`, `itemLabel="grants"`
- When: rendered
- Then: "Showing 1–10 of 247 grants" visible

**Scenario: Singular result**
- Given: `totalResults={1}`, `startIndex={1}`, `endIndex={1}`, `itemLabel="result"`
- When: rendered
- Then: "Showing 1–1 of 1 result" (singular label used)

**Scenario: Zero results**
- Given: `totalResults={0}`, `startIndex={0}`, `endIndex={0}`
- When: rendered
- Then: "Showing 0 results" — no range shown

**Scenario: Sort change fires callback**
- Given: `sortOptions` provided; `onSortChange` spy
- When: user selects "Newest first" from sort dropdown
- Then: `onSortChange("newest")` called

**Scenario: View toggle switches mode**
- Given: `viewOptions=['list','grid']`; `onViewChange` spy; current "list"
- When: user clicks Grid view button
- Then: `onViewChange("grid")` called; Grid button has `aria-pressed="true"`; List button `aria-pressed="false"`

**Scenario: No sort control when sortOptions omitted**
- Given: `sortOptions` not provided
- When: rendered
- Then: no sort select in DOM

**Scenario: Loading skeleton**
- Given: `loading={true}`
- When: rendered
- Then: skeleton shimmer in place of count text; `aria-busy="true"` on count region

**Scenario: Count text announced on change**
- Given: `aria-live="polite"` on count region; filter changes totalResults from 247 to 15
- When: count updates
- Then: screen reader announces new count "Showing 1–10 of 15 grants"

**Scenario: View buttons have accessible labels**
- Given: both view options rendered
- When: accessibility tree inspected
- Then: list button `aria-label="List view"`; grid button `aria-label="Grid view"`

## Edge Cases
- `startIndex > totalResults`: display "Showing 0–0 of N results" or handle gracefully — document behavior
- `endIndex > totalResults`: cap display at `totalResults`
- Very large `totalResults` (> 1,000,000): formatted with locale-appropriate thousands separator
