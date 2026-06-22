# OntarioAccordion

## User Story

As a user on an Ontario government page, I want to expand and collapse sections of content independently, so that I can find the specific information I need without being overwhelmed by a long page of fully-expanded text.

## Domain Subcomponents

- **Accordion item** — Each item in `accordionData` has: `label` (heading text), `content` (body), `accordionContentType` (`'string'` | `'html'`), `isOpen` (initial state), and optional `ariaLabelText` (per-item aria-label override). When `accordionContentType` is `'html'`, `content` is sanitized via `safeHtml()`.
- **ExpandCollapseButton** — Optional object to customize the "Expand all / Collapse all" button text and aria-label.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `accordionData` | `Accordion[] \| string` | No | — | Array of accordion items or JSON string; **HTML-mode `content` sanitized** |
| `expandCollapseButton` | `ExpandCollapseButtonDetails \| string` | No | — | Custom expand/collapse button labels and aria-label |
| `name` | `string` | No | — | Accordion group name; renders as `<h2>` heading |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

### `Accordion` item shape

| Field | Type | Default | Notes |
|-------|------|---------|-------|
| `label` | `string` | — | Section heading (plain text) |
| `content` | `string` | `''` | Body content; **sanitized via `safeHtml()` when `accordionContentType='html'`** |
| `accordionContentType` | `'string' \| 'html'` | `'string'` | Whether `content` is plain text or HTML; defaults to `'string'` when omitted |
| `isOpen` | `boolean` | `false` | Initial expanded state; `Boolean()` coerced — truthy values open the panel |
| `ariaLabelText` | `string` | — | Optional `aria-label` for the individual accordion button; overrides the visible `label` text for screen readers |

### `ExpandCollapseButtonDetails` shape

| Field | Type | Notes |
|-------|------|-------|
| `expandAllSectionsLabel` | `string` | Custom label for the expand-all button (falls back to translated default) |
| `collapseAllSectionsLabel` | `string` | Custom label for the collapse-all button (falls back to translated default) |
| `ariaLabelText` | `string` | Optional `aria-label` for the expand/collapse all button |

### `AccordionChangeDetail` event payload

| Field | Type | Notes |
|-------|------|-------|
| `openIndexes` | `number[]` | Full set of currently-open accordion indexes after the change |
| `changedIndex` | `number` (optional) | The index that was toggled; present on single-item toggles, absent on bulk actions |
| `isBulk` | `boolean` (optional) | `true` when triggered by the expand/collapse all button |
| `reason` | `'init' \| 'toggle-one' \| 'toggle-all'` | Why the event fired; `'init'` fires once on mount |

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
| 11 | Passes per-item `ariaLabelText` through in the `accordionData` array | `it("passes per-item ariaLabelText through")` |
| 12 | Passes `expandCollapseButton.ariaLabelText` through unchanged | `it("passes expandCollapseButton ariaLabelText through")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `content` on items where `accordionContentType='html'` — strips `<script>` | `it("sanitizes html accordion item content")` |
| 2 | Sanitizes `content` on items where `accordionContentType='html'` — strips `onerror` attributes | `it("strips event handlers from html accordion content")` |
| 3 | Does NOT sanitize `content` when `accordionContentType='string'` | `it("does not sanitize plain text accordion content")` |
| 4 | Sanitizes only the HTML-type items when mixed types are present | `it("selectively sanitizes html items in mixed array")` |
| 5 | Accepts `accordionData` as a JSON string, parses and sanitizes before forwarding | `it("accepts accordionData as JSON string")` |
| 6 | Does NOT sanitize `ariaLabelText` (plain text; no HTML rendering path) | `it("does not sanitize ariaLabelText")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `onAccordionChange` event handler through | `it("passes onAccordionChange handler through")` |
| 2 | `onAccordionChange` is called when a panel is opened | `it("fires onAccordionChange when opening a panel")` |
| 3 | `onAccordionChange` is called when a panel is closed | `it("fires onAccordionChange when closing a panel")` |
| 4 | `onAccordionChange` fires on mount with `reason: 'init'` and the initial `openIndexes` | `it("fires onAccordionChange on mount with reason init")` |
| 5 | `onAccordionChange` fires with `isBulk: true` and `reason: 'toggle-all'` when the expand/collapse all button is clicked | `it("fires onAccordionChange with isBulk on toggleAll")` |
| 6 | `onAccordionChange` event detail includes `changedIndex` matching the toggled panel on single-item toggle | `it("onAccordionChange detail includes changedIndex")` |
| 7 | `onAccordionChange` event detail includes `openIndexes` reflecting all currently-open panels | `it("onAccordionChange detail includes openIndexes")` |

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
| 11 | Per-item `ariaLabelText` overrides the visible `label` as the button's accessible name | `it("ariaLabelText overrides label as accessible name")` |

## Spec Conformance

- **SEC-1**: The wrapper maps over `accordionData` items and applies `safeHtml()` only to items where `accordionContentType === 'html'`. The sanitized string is extracted from the `{ __html }` object returned by `safeHtml()` before being placed back in the data array.
- **JSON-1**: When `accordionData` is passed as a JSON string (the upstream component's native format), the wrapper must parse it, apply per-item sanitization, and re-serialize it before forwarding — preserving the upstream's JSON-string input contract.
- **WRAP-1**: `label`, `isOpen`, `accordionContentType`, `ariaLabelText` (per-item), `name`, `language`, and `expandCollapseButton` (including its `ariaLabelText`) are forwarded unchanged.
- **EVENT-1**: The upstream component emits `accordionChange` (DOM: `accordion-change`). The React wrapper exposes this as `onAccordionChange`. The event fires once on mount with `reason: 'init'`, once per single-item toggle with `reason: 'toggle-one'` and `changedIndex` set, and once per bulk toggle with `reason: 'toggle-all'` and `isBulk: true`.
- **DEFAULT-1**: When `accordionContentType` is omitted from an `Accordion` item, the upstream component defaults it to `'string'`. The wrapper must not sanitize such items even if their `content` contains HTML-like strings.
