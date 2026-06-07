# Table

## User Story

As a data consumer, I want a structured, accessible data table with sortable columns and responsive layout options so that I can scan, compare, and reorder tabular information.

## Domain Subcomponents

- **Header row** — `<th scope="col">` cells; sortable headers render a `<button>` and expose `aria-sort`
- **Body rows** — cells render as `<td>` by default; cells with `scope` render as `<th scope="row">` for row headers
- **Caption** — optional `<caption>` element for table identification
- **Scrollable wrapper** — optional `<div>` with `usa-table-container--scrollable` and `tabIndex={0}` for keyboard scrolling

## Task List

### Rendering

| #   | Task                                                                                      | Test(s)                                                           |
| --- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | Renders a `<table>` with `usa-table` class                                                | `it("renders without crashing")`, `it("has the usa-table class")` |
| 2   | Renders column headers                                                                    | `it("renders column headers")`                                    |
| 3   | Renders row data cells                                                                    | `it("renders row data")`                                          |
| 4   | Renders caption when provided                                                             | `it("renders a caption when provided")`                           |
| 5   | Renders sort buttons only for sortable columns                                            | `it("renders sort buttons for sortable columns")`                 |
| 6   | Sortable `<th>` has boolean `data-sortable` attribute (no value)                          | `it("[TBL-1] sortable th has data-sortable boolean attribute")`   |
| 7   | Sortable `<th>` has `role="columnheader"`                                                 | `it("[TBL-2] sortable th has role=columnheader")`                 |
| 8   | Sortable tables render `<div class="usa-table__announcement-region">` after `<table>`     | `it("[TBL-3] renders announcement region for sortable tables")`   |

### Props / Variants

| #   | Task                                                          | Test(s)                                                    |
| --- | ------------------------------------------------------------- | ---------------------------------------------------------- |
| 6   | Applies `usa-table--striped` when `striped=true`              | `it("adds usa-table--striped when striped=true")`          |
| 7   | Wraps in scrollable container when `scrollable=true`          | `it("wraps in scrollable container when scrollable=true")` |
| 8   | Applies `usa-table--bordered` when `bordered=true`            | (source code; no dedicated test)                           |
| 9   | Applies `usa-table--stacked` when `stacked=true`              | (source code; no dedicated test)                           |
| 10  | Applies `usa-table--stacked-header` when `stackedHeader=true` | (source code; no dedicated test)                           |

### State & Interactions

| #   | Task                                                          | Test(s)                                                                    |
| --- | ------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 11  | Sets `aria-sort` on the active sort column                    | `it("sets aria-sort on the active sort column")`                           |
| 12  | Toggles to descending when clicking the already-sorted column | `it("fires onSortChange when a sortable header is clicked")`               |
| 13  | Resets to ascending when clicking a different column          | `it("fires onSortChange with ascending when clicking a different column")` |

### Event Callbacks

| #   | Task                                                                  | Test(s)                                                                    |
| --- | --------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 14  | Fires `onSortChange` with `{ field, direction }` on sort button click | `it("fires onSortChange when a sortable header is clicked")`               |
| 15  | Fires `onSortChange` with ascending direction on new column           | `it("fires onSortChange with ascending when clicking a different column")` |

### Edge Cases

| #   | Task                                                          | Test(s)                               |
| --- | ------------------------------------------------------------- | ------------------------------------- |
| 16  | Renders empty table when no headers/rows provided             | `it("renders without crashing")`      |
| 17  | Row header cells render `<th scope="row">`                    | (source code path; no dedicated test) |
| 18  | Data cells include `data-label` for stacked responsive layout | (source code; no dedicated test)      |

### Accessibility

| #   | Task                                                                                                                  | Test(s)                                     |
| --- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 19  | No axe violations with caption and data                                                                               | `it("has no axe accessibility violations")` |
| 20  | Scrollable wrapper has `tabIndex={0}` for keyboard access                                                             | (source code; no dedicated assertion)       |
| 21  | `aria-sort="none"` on sortable columns that are not the active sort                                                   | (source code; no dedicated assertion)       |
| 22  | `<div class="usa-table__announcement-region usa-sr-only" aria-live="polite" aria-atomic="true">` follows sort table  | `it("[TBL-3] announcement region has correct aria attributes")`  |

## Spec Conformance

- **TBL-1**: Sortable `<th>` elements carry `data-sortable` as a boolean attribute with no value, matching the USWDS HTML pattern (not `data-sortable="true"`).
- **TBL-2**: Sortable `<th>` elements have `role="columnheader"` to explicitly declare their role to assistive technology.
- **TBL-3**: When a table has any sortable column, a `<div class="usa-table__announcement-region usa-sr-only" aria-live="polite" aria-atomic="true">` is rendered immediately after the `<table>` element to satisfy WCAG 4.1.3 status message requirements for sort-order changes.
