# OntarioTable

## User Story

As a user reviewing data from an Ontario government service, I want to see information presented in a clearly structured table with accessible column headers and row striping, so that I can scan and compare data efficiently.

## Domain Subcomponents

- **TableColumnOptions** — Column definition: `title` (header text), `key` (maps to row data), `type` (e.g., `'numeric'` for right-alignment).
- **TableRowOptions** — Row data: a `data` object where each key maps to a `TableCellOptions` value. Cell values may be strings; those containing HTML are sanitized via `safeHtml()`.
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

### `TableRowOptions` shape

| Field | Type | Notes |
|-------|------|-------|
| `data` | `Record<string, TableCellOptions>` | Map of column key → cell value |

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

## Spec Conformance

- **SEC-1**: Cell sanitization applies only to string cell values that are detected as containing HTML (i.e., contain `<` characters). Plain text strings with no HTML are passed through unchanged — this prevents double-encoding of legitimate text like `"Price < $10"`. Use `/<[a-z][\s\S]*>/i.test(cellValue)` as the detection heuristic before calling `safeHtml()`.
- **JSON-1**: When `tableData` or `tableColumns` are passed as JSON strings, the wrapper parses, processes, and re-serializes before forwarding — preserving the upstream's JSON-string input contract.
- **WRAP-1**: `caption`, `condensed`, `fullWidth`, `zebraStripes`, and column `title`/`key`/`type` values are forwarded unchanged.
