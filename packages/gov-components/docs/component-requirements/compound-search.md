# CompoundSearch

## Overview
A dual-field search component pairing a primary text input (keyword/query) with a secondary context input (location, category, or date range), submitted together as a single search action. This is the **base search form component** — `HeroSearch` composes it as its search form implementation.

> **Composition note:** The `SearchField` type defined here is the canonical definition. It is re-exported for use in `HeroSearch`. `CompoundSearch` renders in any layout context (inside a hero, inside a filter bar, inline on a results page). `HeroSearch` wraps `CompoundSearch` in a full-width hero section with background and heading. Ubiquitous on government job and service search portals. Sources: USAJOBS (keyword + location with "Remote" option), CA DMV (site search + office locator), Utah.gov (site search + category + government class filter). Replaces the standard single-field USWDS `Search` component on portals where context is required for useful results.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `primaryField` | `SearchField` | Yes | — | Main search field config |
| `secondaryField` | `SearchField` | No | — | Context field config; if omitted, renders as standard single-field search |
| `onSearch` | `(primary: string, secondary?: string) => void` | Yes | — | Called when form submitted |
| `submitLabel` | `string` | No | `'Search'` | Submit button label |
| `layout` | `'horizontal' \| 'stacked'` | No | `'horizontal'` | Field arrangement on desktop |
| `defaultPrimaryValue` | `string` | No | — | Pre-filled primary field value |
| `defaultSecondaryValue` | `string` | No | — | Pre-filled secondary field value |
| `loading` | `boolean` | No | `false` | Shows spinner in submit button while loading |
| `className` | `string` | No | — | Additional CSS classes |

### SearchField type
```ts
{
  id: string;
  label: string;
  placeholder?: string;
  hint?: string;
  type?: 'text' | 'combobox';      // combobox enables autocomplete dropdown
  suggestions?: string[];           // Static suggestions for combobox
  onSuggest?: (query: string) => Promise<string[]>;  // Async suggestions
  specialOptions?: Array<{label: string, value: string}>;  // e.g. [{label:'Remote',value:'remote'}]
}
```

## Behavior Specifications

### Rendering
- `<form>` element wrapping both fields + submit button
- Horizontal layout (desktop): primary input | secondary input | submit button in a single row
- Stacked layout or mobile: fields stack vertically; submit button full width below
- Both fields have visible labels (above inputs; not placeholder-only labels)
- Submit button: magnifying glass icon + label; spinner replaces icon when `loading={true}`
- `specialOptions` on secondary field: renders as linked chips/tags below the input (e.g. "Remote" tag that sets value)

### Interactions
- Submit button click OR Enter in either field: fires `onSearch(primaryValue, secondaryValue)`
- Autocomplete (`type='combobox'`): dropdown shows suggestions as user types; selecting a suggestion fills the field but does not auto-submit
- `specialOptions` chip click: sets secondaryField value and does not auto-submit
- `loading={true}`: submit button disabled + shows spinner; inputs remain enabled

### States
- **Default**: both fields empty
- **Filled**: one or both fields have values
- **Loading**: submit button disabled + spinner
- **With autocomplete open**: suggestion dropdown visible

### Accessibility
- Root `<form>`: `role="search"` and `aria-label` describing what is being searched (e.g. "Search jobs")
- Both fields: `<label>` elements associated via `for`/`id`; not placeholder-only
- Submit button: `aria-label="Search [context]"` if icon-only; text label if visible
- Autocomplete dropdown: `role="listbox"` / `aria-expanded` on input / `aria-activedescendant` on focused option
- Loading state: submit button has `aria-disabled="true"` + `aria-label="Searching..."` when loading
- Special options: each chip is a `<button type="button">` with `aria-pressed`
- WCAG 1.3.1: labels are not placeholder text alone
- WCAG 2.1.1: all functionality operable via keyboard

### USWDS Conventions
- Root form: `usa-search usa-search--compound`
- Primary input: `usa-input usa-search__input`
- Secondary input: `usa-input usa-search__context-input`
- Submit: `usa-button usa-search__submit-button`
- Special options: `usa-tag-group usa-search__quick-options`
- Horizontal layout: CSS flexbox row; secondary shrinks to 40% on tablet+

## Test Scenarios (Given/When/Then)

**Scenario: Both fields submitted together**
- Given: `onSearch` spy; user types "nurse" in primary, "Seattle, WA" in secondary
- When: user clicks Search
- Then: `onSearch("nurse", "Seattle, WA")` called once

**Scenario: Enter in primary field submits**
- Given: primary field focused with value "engineer"
- When: user presses Enter
- Then: `onSearch("engineer", "")` called (secondary may be empty)

**Scenario: Enter in secondary field submits**
- Given: secondary field focused with value "Remote"
- When: user presses Enter
- Then: `onSearch("", "Remote")` called

**Scenario: No secondary field — single field search**
- Given: `secondaryField` not provided
- When: rendered
- Then: only one input rendered; functions as standard single-field search

**Scenario: Special option sets secondary value**
- Given: secondaryField has `specialOptions=[{label:'Remote',value:'remote'}]`
- When: user clicks "Remote" chip
- Then: secondary field value becomes "remote"; no form submission

**Scenario: loading disables submit button**
- Given: `loading={true}`
- When: rendered
- Then: submit button has `disabled` and `aria-disabled="true"`; spinner visible

**Scenario: form role="search"**
- Given: CompoundSearch rendered
- When: accessibility tree inspected
- Then: form has `role="search"` and descriptive `aria-label`

**Scenario: Labels are not placeholders**
- Given: both fields rendered
- When: rendered
- Then: both `<label>` elements visible above inputs; not hidden or placeholder-only

**Scenario: defaultValues pre-fill fields**
- Given: `defaultPrimaryValue="nurse"`, `defaultSecondaryValue="Washington, DC"`
- When: rendered
- Then: primary input has value "nurse"; secondary input has "Washington, DC"

**Scenario: Autocomplete suggestions shown**
- Given: primary field `type="combobox"`, user types "nur"
- When: suggestions returned
- Then: listbox dropdown shows suggestions; arrow keys navigate them

## Edge Cases
- Both fields empty on submit: `onSearch("", "")` — consumer decides if empty search is valid
- `onSuggest` throws: gracefully handle; hide dropdown; log error
- Pasting into a field: `onSearch` fires only on explicit submit, not on paste
- RTL layout: horizontal order reverses; labels still correctly associated
