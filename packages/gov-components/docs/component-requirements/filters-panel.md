# FiltersPanel

## Overview
A full-featured filter panel for search results pages. Always used together with `ResultsBar` on search results pages — `FiltersPanel` handles filter *input*, `ResultsBar` handles results *output and secondary controls*.

> **Integration note:** On a search results page, render `FiltersPanel` (sidebar or drawer) + `ResultsBar` (above results list) + results list together. They are complementary, not overlapping. `FiltersPanel` manages what results to show; `ResultsBar` shows how many are showing and how to sort/view them. See `results-bar.md` for the counterpart spec. Combines collapsible filter groups (checkboxes, radio buttons, range sliders, date ranges), "Apply filters" and "Clear all" actions, and active filter chips showing current selections. Goes significantly beyond a simple checkbox list — it is the standard pattern for any search results page in a government portal. Sources: NSW Design System `filters` component. Applicable to Grantmaking, Service Provider Portal, LPI, and Recruitment Applicant sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `groups` | `FilterGroup[]` | Yes | — | Filter group definitions |
| `value` | `FilterValues` | Yes | — | Current active filter values (controlled) |
| `onChange` | `(values: FilterValues) => void` | Yes | — | Called when any filter changes |
| `onApply` | `() => void` | No | — | Called when "Apply filters" button clicked (if omitted, changes apply immediately) |
| `onClearAll` | `() => void` | Yes | — | Called when "Clear all" clicked |
| `resultCount` | `number` | No | — | Number of results matching current filters (shown on Apply button) |
| `layout` | `'sidebar' \| 'drawer'` | No | `'sidebar'` | Sidebar is inline; drawer opens from side on mobile |
| `className` | `string` | No | — | Additional CSS classes |

### FilterGroup type
```ts
{
  id: string;
  label: string;
  type: 'checkbox' | 'radio' | 'range' | 'daterange';
  defaultOpen?: boolean;
  options?: Array<{value: string, label: string, count?: number}>;  // for checkbox/radio
  min?: number; max?: number; step?: number;                        // for range
  dateFormat?: string;                                              // for daterange
}
```

## Behavior Specifications

### Rendering
- Header: "Filters" heading + "Clear all" link (grayed when no active filters)
- Active filter chips: row of `<button>` chips with × to remove individual filters; hidden when no active filters
- Filter groups: each as a collapsible `<details>`/`<summary>` (or accordion) with group label
- Checkbox group: list of checkboxes with optional result count badges
- Radio group: list of radio buttons
- Range group: slider with min/max inputs
- Apply button (when `onApply` provided): "Show X results" where X = `resultCount`
- Layout `'drawer'`: on mobile, entire panel renders inside a Drawer component; toggle button on results page

### Interactions
- Checkbox: toggle individual option; fires `onChange` immediately
- Radio: select one option; fires `onChange` immediately
- Range slider: fires `onChange` on release (not on every drag increment)
- Date range: fires `onChange` on valid complete date entry
- Active chip × button: removes that single filter; fires `onChange`
- "Clear all": removes all active filters; fires `onClearAll`
- Apply button: fires `onApply`; does not change filter values itself
- Group accordion: toggle open/closed; state not persisted (resets on remount)

### States
- **No active filters**: "Clear all" disabled/hidden; no chips row; all groups at defaultOpen state
- **Active filters**: chips row visible; "Clear all" enabled
- **All filters cleared**: chips row hidden; "Clear all" disabled
- **Mobile drawer**: closed → trigger button visible; open → panel slides in from left/right

### Accessibility
- Root: `<form>` or `<div role="group" aria-label="Search filters">`
- Group accordion: `<details>`/`<summary>` or `<button aria-expanded>` + controlled div
- Each group: `<fieldset>` with `<legend>` = group label
- Checkbox/radio: standard USWDS checkbox/radio within fieldset
- Active chips: `<ul aria-label="Active filters">` with `<li>` per chip; chip × button: `aria-label="Remove [filter name] filter"`
- Result count live region: `<div aria-live="polite">` announces result count changes
- "Clear all": `aria-label="Clear all filters"`
- Range slider: `aria-valuemin`, `aria-valuemax`, `aria-valuenow` on input
- WCAG 2.1 AA: all filter controls keyboard accessible; focus visible

### USWDS Conventions
- Root: `usa-filters-panel`
- Group: `usa-filters-panel__group` wrapping `<fieldset>`
- Active chips: `usa-chip-group`
- Chip: `usa-chip` with `usa-chip--removable`
- Apply button: `usa-button`
- Clear all: `usa-link` or `usa-button--unstyled`

## Test Scenarios (Given/When/Then)

**Scenario: Checkbox toggle fires onChange**
- Given: checkbox group with "Full-time" option; `onChange` spy
- When: user checks "Full-time"
- Then: `onChange` called with `{[groupId]: ['full-time']}`

**Scenario: Active chip appears after selection**
- Given: no active filters; user checks "Full-time"
- When: filter applied
- Then: "Full-time" chip visible in active chips row with × button

**Scenario: Chip × removes individual filter**
- Given: two active filters; `onChange` spy
- When: user clicks × on "Full-time" chip
- Then: `onChange` called without "full-time" in values; chip removed

**Scenario: Clear all fires onClearAll**
- Given: active filters present; `onClearAll` spy
- When: user clicks "Clear all"
- Then: `onClearAll` called; `onChange` not called directly

**Scenario: Apply button shows result count**
- Given: `resultCount={47}`, `onApply` provided
- When: rendered with active filters
- Then: button reads "Show 47 results"

**Scenario: No Apply button when onApply omitted**
- Given: `onApply` not provided
- When: rendered
- Then: no "Apply" button; changes apply immediately via `onChange`

**Scenario: Group accordion toggles**
- Given: group `defaultOpen={false}`
- When: user clicks group summary/header
- Then: group expands; checkboxes visible

**Scenario: Clear all disabled when no active filters**
- Given: `value={}` (no active filters)
- When: rendered
- Then: "Clear all" is disabled or not rendered

**Scenario: Active chips have accessible remove label**
- Given: active filter chip "Agency: EPA"
- When: accessibility tree inspected
- Then: × button has `aria-label="Remove Agency: EPA filter"`

**Scenario: Range filter fires onChange on release**
- Given: range slider in a group
- When: user drags slider and releases
- Then: `onChange` fires with new range value; does NOT fire on every drag step

## Edge Cases
- `resultCount=0` on Apply button: "Show 0 results" — let consumer decide if Apply should be disabled when 0
- Filter group with no options (empty options array): group still renders but with "No options available" message
- All options in a checkbox group selected: valid state; chip for each selected option
- `layout='drawer'` on desktop: falls back to sidebar
