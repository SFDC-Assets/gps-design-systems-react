# OntarioAccordion

## User Story

As a user on an Ontario government page, I want to expand and collapse sections of content independently, so that I can find the specific information I need without being overwhelmed by a long page of fully-expanded text.

## Domain Subcomponents

- **Accordion item** — Each item in `accordionData` has: `label` (heading text), `content` (body), `accordionContentType` (`'string'` | `'html'`), and `isOpen` (initial state). When `accordionContentType` is `'html'`, `content` is sanitized via `safeHtml()`.
- **ExpandCollapseButton** — Optional object to customize the "Expand all / Collapse all" button text.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `accordionData` | `Accordion[] \| string` | No | — | Array of accordion items or JSON string; **HTML-mode `content` sanitized** |
| `expandCollapseButton` | `ExpandCollapseButtonDetails \| string` | No | — | Custom expand/collapse button labels |
| `name` | `string` | No | — | Accordion group name |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

### `Accordion` item shape

| Field | Type | Notes |
|-------|------|-------|
| `label` | `string` | Section heading (plain text) |
| `content` | `string` | Body content; **sanitized via `safeHtml()` when `accordionContentType='html'`** |
| `accordionContentType` | `'string' \| 'html'` | Whether `content` is plain text or HTML |
| `isOpen` | `boolean` | Initial expanded state |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `name` prop through | `it("passes name prop through")` |
| 3 | Passes `language` prop through | `it("passes language prop through")` |
| 4 | Passes `accordionData` array with string-type items through unchanged | `it("passes string-type accordionData through")` |
| 5 | Passes `expandCollapseButton` prop through | `it("passes expandCollapseButton prop through")` |
| 6 | Renders all item `label` values in the DOM | `it("renders all item labels")` |
| 7 | Items without `isOpen` set default to collapsed (panel hidden) | `it("all panels start collapsed by default")` |
| 8 | An item with `isOpen: true` starts expanded (panel visible) | `it("item with isOpen true starts expanded")` |
| 9 | Clicking a collapsed header button expands its panel | `it("clicking a button opens its panel")` |
| 10 | Clicking an expanded header button collapses its panel | `it("clicking an open button closes its panel")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `content` on items where `accordionContentType='html'` — strips `<script>` | `it("sanitizes html accordion item content")` |
| 2 | Sanitizes `content` on items where `accordionContentType='html'` — strips `onerror` attributes | `it("strips event handlers from html accordion content")` |
| 3 | Does NOT sanitize `content` when `accordionContentType='string'` | `it("does not sanitize plain text accordion content")` |
| 4 | Sanitizes only the HTML-type items when mixed types are present | `it("selectively sanitizes html items in mixed array")` |
| 5 | Accepts `accordionData` as a JSON string, parses and sanitizes before forwarding | `it("accepts accordionData as JSON string")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `onAccordionChange` event handler through | `it("passes onAccordionChange handler through")` |
| 2 | `onAccordionChange` is called when a panel is opened | `it("fires onAccordionChange when opening a panel")` |
| 3 | `onAccordionChange` is called when a panel is closed | `it("fires onAccordionChange when closing a panel")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations with accordion items provided | `it("has no axe violations with accordion data")` |
| 3 | Header button has `aria-expanded="true"` when its panel is open | `it("button has aria-expanded true when panel is open")` |
| 4 | Header button has `aria-expanded="false"` when its panel is collapsed | `it("button has aria-expanded false when panel is collapsed")` |
| 5 | ArrowDown moves focus to the next header button | `it("ArrowDown moves focus to the next button")` |
| 6 | ArrowDown wraps focus from the last button to the first | `it("ArrowDown wraps from last to first button")` |
| 7 | ArrowUp moves focus to the previous header button | `it("ArrowUp moves focus to the previous button")` |
| 8 | ArrowUp wraps focus from the first button to the last | `it("ArrowUp wraps from first to last button")` |
| 9 | Home key moves focus to the first header button | `it("Home key moves focus to the first button")` |
| 10 | End key moves focus to the last header button | `it("End key moves focus to the last button")` |

## Spec Conformance

- **SEC-1**: The wrapper maps over `accordionData` items and applies `safeHtml()` only to items where `accordionContentType === 'html'`. The sanitized string is extracted from the `{ __html }` object returned by `safeHtml()` before being placed back in the data array.
- **JSON-1**: When `accordionData` is passed as a JSON string (the upstream component's native format), the wrapper must parse it, apply per-item sanitization, and re-serialize it before forwarding — preserving the upstream's JSON-string input contract.
- **WRAP-1**: `label`, `isOpen`, `accordionContentType`, `name`, `language`, and `expandCollapseButton` are forwarded unchanged.
