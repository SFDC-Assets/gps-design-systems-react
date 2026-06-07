# EligibilityFilter

## Overview
A structured filter where users first self-identify their eligibility category before the filter options are applied to search results. Used where certain results are only accessible to specific audiences (veterans, federal employees, specific income brackets). The self-identification step makes filters semantically meaningful rather than arbitrary checkboxes. Sources: USAJOBS (hiring paths — veteran, federal employee, public), NY.gov (Service Finder eligibility routing), VA.gov (benefit eligibility screening).

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `categories` | `EligibilityCategory[]` | Yes | — | Available eligibility categories |
| `selectedIds` | `string[]` | Yes | — | Currently selected category IDs |
| `onChange` | `(ids: string[]) => void` | Yes | — | Called when selection changes |
| `heading` | `string` | No | `'Who can apply'` | Filter section heading |
| `multiSelect` | `boolean` | No | `false` | Whether multiple categories can be selected |
| `showResultCounts` | `boolean` | No | `false` | Show result count per category |
| `className` | `string` | No | — | Additional CSS classes |

### EligibilityCategory type
```ts
{
  id: string;
  label: string;
  description?: string;           // Explains what this category means
  iconSrc?: string;               // Optional category icon
  resultCount?: number;           // Shown when showResultCounts={true}
  exclusive?: boolean;            // If selected, deselects all others
}
```

## Behavior Specifications

### Rendering
- Section heading + list of eligibility categories
- Each category: icon (optional) + label + description (optional) + result count badge (optional)
- `multiSelect={false}`: radio-button semantics; exactly one category active
- `multiSelect={true}`: checkbox semantics; multiple categories can be active
- `exclusive={true}` category: when selected, deselects all others; when others selected, this deselects

### Inputs
- `selectedIds`: controlled; consumer manages state
- Selection drives external filtering — this component only manages which IDs are selected

### Events
- **`onChange`** `(ids: string[]) => void`: fires when selection changes

### Expected Reactions
- Select category (multiSelect=false): `onChange([newId])` — replaces entire selection
- Select category (multiSelect=true): `onChange([...selectedIds, newId])`
- Deselect category (multiSelect=true): `onChange(selectedIds.filter(id => id !== removedId))`
- Select `exclusive` category: `onChange([exclusiveId])` — all others cleared
- Select non-exclusive when exclusive is selected: exclusive deselected; `onChange([newId])`

### Validation
- `selectedIds` containing IDs not in `categories`: ignored silently
- `exclusive={true}` + `multiSelect={false}`: redundant but valid; all single-select behaves exclusively

### Accessibility
- `multiSelect={false}`: `<fieldset>` + `<legend>` + `<input type="radio">` per category
- `multiSelect={true}`: `<fieldset>` + `<legend>` + `<input type="checkbox">` per category
- Category descriptions: associated via `aria-describedby` on the radio/checkbox input
- Result counts: `<span class="usa-sr-only">({count} results)</span>` within category label
- Icons: `aria-hidden="true"` on icon images
- WCAG 1.3.1: fieldset/legend provides group label for radio/checkbox group

### USWDS Conventions
- Root: `usa-eligibility-filter`
- Fieldset: `usa-fieldset`
- Legend: `usa-legend`
- Each category: `usa-radio` or `usa-checkbox` per USWDS patterns
- Description: `usa-radio__label-description` or `usa-checkbox__label-description`
- Count badge: `usa-tag usa-tag--count`

## Test Scenarios (Given/When/Then)

**Scenario: Single-select (radio)**
- Given: `multiSelect={false}`; 3 categories; none selected
- When: rendered
- Then: 3 radio inputs in a fieldset; none checked

**Scenario: Select category fires onChange**
- Given: `multiSelect={false}`; `onChange` spy
- When: user selects "Veterans" category
- Then: `onChange(['veterans'])` called

**Scenario: Multi-select adds to array**
- Given: `multiSelect={true}`; `selectedIds=['veterans']`; `onChange` spy
- When: user checks "Federal employees"
- Then: `onChange(['veterans', 'federal-employees'])` called

**Scenario: Exclusive category clears others**
- Given: `multiSelect={true}`; `selectedIds=['veterans','public']`; category with `exclusive={true}`
- When: user selects exclusive category
- Then: `onChange([exclusiveId])` — all others deselected

**Scenario: Result counts displayed**
- Given: `showResultCounts={true}`; category with `resultCount={47}`
- When: rendered
- Then: "47" count badge visible; sr-only "(47 results)"

**Scenario: Category description shown**
- Given: category with `description="Applies to all current federal civilian employees"`
- When: rendered
- Then: description text visible below category label

**Scenario: Fieldset with legend**
- Given: `heading="Who can apply"`
- When: rendered
- Then: `<fieldset>` with `<legend>Who can apply</legend>`

**Scenario: Radio inputs in single-select**
- Given: `multiSelect={false}`
- When: DOM inspected
- Then: `<input type="radio">` elements in fieldset (not checkboxes)

**Scenario: Checkbox inputs in multi-select**
- Given: `multiSelect={true}`
- When: DOM inspected
- Then: `<input type="checkbox">` elements in fieldset

## Edge Cases
- `categories` empty: heading rendered; empty fieldset with no options — render null or "No eligibility categories available"
- `selectedIds` contains non-existent ID: silently ignored; no selected visual state
- All categories have `exclusive={true}`: only one can be selected at a time; behaves like single-select
