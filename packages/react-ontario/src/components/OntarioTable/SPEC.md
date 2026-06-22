# OntarioTable

## User Story

As a user reviewing data from an Ontario government service, I want to see information presented in a clearly structured table with accessible column headers and row striping, so that I can scan and compare data efficiently.

## Domain Subcomponents

- **TableColumnOptions** — Column definition: `title` (header text), `key` (maps to row data), `type` (e.g., `'numeric'` for right-alignment), `colSpan` (optional column span integer).
- **TableRowOptions** — Row data: a `data` object where each key maps to a `TableCellOptions` value. Cell values may be strings; those containing HTML are sanitized via `safeHtml()`. Rows may also carry `highlight`, `footer`, or `subtotal` flags that the upstream component uses to apply special styling.
- **zebraStripes** — Row striping: `'auto'` (enabled when ≥5 rows), `'enabled'` (always on), `'disabled'` (always off).

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `string` | No | — | Table caption (accessible title) |
| `tableColumns` | `TableColumnOptions[] \| string` | No | — | Column definitions |
| `tableData` | `TableRowOptions[] \| string` | No | — | Row data; **HTML cell values sanitized** |
| `condensed` | `boolean` | No | `false` | Reduced cell padding |
| `fullWidth` | `boolean` | No | `false` | Extends to full container width |
| `zebraStripes` | `'auto' \| 'enabled' \| 'disabled'` | No | `'auto'` | Alternating row background |

### `TableColumnOptions` shape

| Field | Type | Notes |
|-------|------|-------|
| `title` | `string` | Column header text (plain text) |
| `key` | `string` | Maps to keys in row data objects |
| `type` | `string` | Optional; `'numeric'` right-aligns the column |
| `colSpan` | `number` | Optional; integer column span applied to the header cell |

### `TableRowOptions` shape

| Field | Type | Notes |
|-------|------|-------|
| `data` | `Record<string, TableCellOptions>` | Map of column key → cell value |
| `highlight` | `string \| boolean` | Optional; marks the row as highlighted (e.g. `"true"` or `true`) |
| `footer` | `boolean` | Optional; marks the row as a footer/total row |
| `subtotal` | `string \| boolean` | Optional; marks the row as a subtotal row (e.g. `"true"` or `true`) |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `caption` prop through | `it("passes caption prop through")` |
| 3 | Passes `condensed` prop through | `it("passes condensed prop through")` |
| 4 | Passes `fullWidth` prop through | `it("passes fullWidth prop through")` |
| 5 | Passes `zebraStripes` prop through | `it("passes zebraStripes prop through")` |
| 6 | Passes `tableColumns` array through | `it("passes tableColumns through")` |
| 7 | Passes `tableData` with plain-text cells through unchanged | `it("passes plain-text tableData through")` |
| 8 | Renders column header text in the DOM for each entry in `tableColumns` | `it("renders column header text in the DOM")` |
| 9 | Renders cell values in the DOM for each row in `tableData` | `it("renders row cell values in the DOM")` |
| 10 | Renders `caption` as a visible `<caption>` element inside the `<table>` | `it("renders caption as a caption element")` |
| 11 | Renders an empty table (no rows, no error) when `tableData` is an empty array | `it("renders gracefully with empty tableData array")` |
| 12 | Renders an empty table (no columns, no error) when `tableColumns` is an empty array | `it("renders gracefully with empty tableColumns array")` |
| 13 | Applies zebra-stripe styling automatically when `tableData` has 5 or more rows and `zebraStripes` is `'auto'` | `it("applies zebra stripes automatically for 5+ rows")` |
| 14 | Does not apply zebra-stripe styling when `tableData` has fewer than 5 rows and `zebraStripes` is `'auto'` | `it("does not apply zebra stripes automatically for fewer than 5 rows")` |
| 15 | Always applies zebra-stripe styling when `zebraStripes` is `'enabled'`, regardless of row count | `it("always applies zebra stripes when zebraStripes is enabled")` |
| 16 | Never applies zebra-stripe styling when `zebraStripes` is `'disabled'`, regardless of row count | `it("never applies zebra stripes when zebraStripes is disabled")` |
| 17 | Applies a right-alignment class/attribute to cells in a column whose `type` is `'numeric'` | `it("right-aligns numeric column cells")` |
| 18 | Applies a right-alignment class/attribute to the header cell of a `'numeric'` column | `it("right-aligns numeric column header cell")` |
| 19 | Forwards a row's `highlight` flag unchanged so the upstream component can apply highlight styling | `it("forwards highlight row flag through")` |
| 20 | Forwards a row's `footer` flag unchanged so the upstream component can apply footer styling | `it("forwards footer row flag through")` |
| 21 | Forwards a row's `subtotal` flag unchanged so the upstream component can apply subtotal styling | `it("forwards subtotal row flag through")` |
| 22 | Forwards a column's `colSpan` value unchanged so the upstream component can apply the span | `it("forwards colSpan on column through")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `condensed` defaults to `false` when not supplied | `it("condensed defaults to false")` |
| 2 | `fullWidth` defaults to `false` when not supplied | `it("fullWidth defaults to false")` |
| 3 | `zebraStripes` defaults to `'auto'` when not supplied | `it("zebraStripes defaults to auto")` |
| 4 | Row `highlight`, `footer`, and `subtotal` fields are passed through to the web component without modification | `it("row metadata flags are forwarded unchanged")` |
| 5 | Column `colSpan` field is passed through to the web component without modification | `it("column colSpan is forwarded unchanged")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes HTML string cell values in `tableData` — strips `<script>` | `it("sanitizes html cell values in tableData")` |
| 2 | Sanitizes HTML string cell values — strips `onerror` attributes | `it("strips event handlers from html cell values")` |
| 3 | Passes plain-text cell values through unchanged (no over-sanitization) | `it("does not sanitize plain text cell values")` |
| 4 | Accepts `tableData` as JSON string, parses and sanitizes before forwarding | `it("accepts tableData as JSON string")` |
| 5 | Accepts `tableColumns` as JSON string, parses before forwarding | `it("accepts tableColumns as JSON string")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `tableColumns` and `tableData` are provided | `it("has no axe violations with data")` |
| 3 | Each column header `<th>` element has `scope="col"` | `it("column header th elements have scope=col")` |
| 4 | Each data cell `<td>` has a `data-label` attribute matching its column's `title` | `it("data cells have data-label matching column title")` |

## Spec Conformance

- **SEC-1**: Cell sanitization applies only to string cell values that are detected as containing HTML (i.e., contain `<` characters). Plain text strings with no HTML are passed through unchanged — this prevents double-encoding of legitimate text like `"Price < $10"`. Use `/<[a-z][\s\S]*>/i.test(cellValue)` as the detection heuristic before calling `safeHtml()`.
- **JSON-1**: When `tableData` or `tableColumns` are passed as JSON strings, the wrapper parses, processes, and re-serializes before forwarding — preserving the upstream's JSON-string input contract.
- **WRAP-1**: `caption`, `condensed`, `fullWidth`, `zebraStripes`, and column `title`/`key`/`type`/`colSpan` values are forwarded unchanged.
- **WRAP-2**: Row-level metadata fields (`highlight`, `footer`, `subtotal`) are part of the `TableRowOptions` contract and must be forwarded unchanged alongside `data`. The wrapper must not strip these fields during sanitization or JSON re-serialization.
