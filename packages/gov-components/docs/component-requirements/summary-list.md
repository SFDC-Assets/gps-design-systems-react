# SummaryList

## Overview
A structured key-value list used for "Check your answers" review steps in multi-step forms, and for displaying structured metadata on detail pages. Each row shows a question/label + the user's answer/value, with an optional "Change" link back to the relevant form step. Sources: GOV.UK Design System (canonical implementation), Canada GC Design System, Netherlands NL `data-summary`. Critical for all multi-step application flows across the 11 gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `rows` | `SummaryRow[]` | Yes | — | Array of key-value pairs |
| `heading` | `string` | No | — | Optional section heading above the list |
| `headingLevel` | `2 \| 3 \| 4` | No | `2` | Heading element level |
| `bordered` | `boolean` | No | `true` | Show row borders |
| `className` | `string` | No | — | Additional CSS classes |

### SummaryRow type
```ts
{
  key: string;                          // Question/label text
  value: string | ReactNode;            // Answer/value (can be multi-line or formatted)
  changeHref?: string;                  // URL of the form step to edit this answer
  changeLabel?: string;                 // Custom change link text (default: "Change")
  changeAriaLabel?: string;             // Full accessible label: "Change [key]"
  hiddenChangeKey?: string;             // Screen-reader-only context appended to "Change" link
}
```

## Behavior Specifications

### Rendering
- Optional heading above the list
- `<dl>` element containing one row per entry
- Each row: `<div>` wrapper containing `<dt>` (key) + `<dd>` (value) + optional `<dd>` (change link)
- Change link rendered as an `<a>` within its own `<dd>` column, right-aligned
- When `value` is ReactNode (e.g. an address with line breaks): ReactNode renders inside `<dd>` preserving structure
- No change link when `changeHref` omitted

### Interactions
- Change links navigate to their `changeHref` destinations (form step pages)
- No expand/collapse; all rows visible

### States
- **Default**: key + value with optional change link
- **No change links**: key + value only (read-only display mode)
- **Empty value**: value `<dd>` renders empty or with a dash placeholder

### Accessibility
- `<dl>` provides semantic key-value structure
- `<dt>` labels paired with `<dd>` values
- Change link accessible name must include the key for context: `aria-label="Change [key]"` or `aria-label={changeAriaLabel}` — critical because multiple "Change" links on the same page would otherwise all announce identically
- Heading element: correct heading level in page hierarchy
- WCAG 2.1: change link text must be unique in accessible name on the page (achieved via `aria-label`)

### USWDS Conventions
- Root: `usa-summary-list`
- Row wrapper: `usa-summary-list__row`
- Key: `usa-summary-list__key` (`<dt>`)
- Value: `usa-summary-list__value` (`<dd>`)
- Change cell: `usa-summary-list__actions` (`<dd>`)
- Change link: `usa-link` + `usa-summary-list__change`
- Bordered variant uses `border-bottom` on each row

## Test Scenarios (Given/When/Then)

**Scenario: Basic render**
- Given: `rows=[{key:'Full name', value:'Jane Smith'}]`
- When: rendered
- Then: `<dl>` with `<dt>Full name</dt><dd>Jane Smith</dd>` present

**Scenario: Change link renders**
- Given: row with `changeHref="/step-1"`, `key="Email address"`
- When: rendered
- Then: "Change" link pointing to "/step-1" visible in same row

**Scenario: Change link has accessible name**
- Given: row `key="Date of birth"`, no `changeAriaLabel`
- When: accessibility tree inspected
- Then: change link accessible name is "Change Date of birth" (not just "Change")

**Scenario: Multiple change links are unique**
- Given: three rows each with a Change link and different keys
- When: accessibility tree inspected
- Then: each Change link has a unique accessible name containing the key text

**Scenario: ReactNode value**
- Given: value is `<span>Line 1<br/>Line 2</span>`
- When: rendered
- Then: `<dd>` contains the ReactNode with two lines

**Scenario: Empty value**
- Given: `value=""` or `value={null}`
- When: rendered
- Then: `<dd>` renders with `—` (em dash) placeholder

**Scenario: Heading renders at correct level**
- Given: `heading="Your contact details"`, `headingLevel={3}`
- When: rendered
- Then: `<h3>Your contact details</h3>` above the `<dl>`

**Scenario: Unbordered variant**
- Given: `bordered={false}`
- When: rendered
- Then: rows have no border-bottom separator

**Scenario: No change links in read-only mode**
- Given: no row has a `changeHref`
- When: rendered
- Then: no "Change" links in DOM; no empty action `<dd>` elements

## Edge Cases
- `key` text containing special characters renders as plain text (HTML-escaped)
- `changeLabel` custom text (e.g. "Update" instead of "Change"): `changeAriaLabel` should also be customized to include key context
- Row with `value` as an array of strings: consumer should join or format before passing; component does not flatten arrays
- Rows with identical keys: rendered as-is (no deduplication); consumer responsibility to avoid
