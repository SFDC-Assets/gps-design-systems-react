# OntarioHintExpander

## User Story

As a user filling out an Ontario government form, I want to expand a collapsible hint section to read detailed guidance without the extra text cluttering the form at all times, so that I can find the help I need without losing focus on the form.

## Domain Subcomponents

- **Content** — The expandable guidance text. May contain HTML markup when `contentType='html'`. When it does, the content is sanitized via `safeHtml()` before being passed to the upstream component.
- **Hint** — A string displayed inline above or beside the expander trigger.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `hint` | `string` | **Yes** | — | Trigger/toggle label text |
| `content` | `string` | **Yes** | — | Expanded guidance; HTML when `contentType='html'` |
| `contentType` | `'string' \| 'html'` | No | `'string'` | How `content` is rendered |
| `elementId` | `string` | No | — | Sets `id` on the element; drives button and panel ids internally |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `ariaControls` | `string` | No | — | Forwarded as `aria-controls` on the host element; consumed by upstream to link the expander button to its controlled panel |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `hint` through | `it("passes hint prop through")` |
| 3 | Passes plain text `content` through unchanged | `it("passes plain text content through")` |
| 4 | Passes `language` through | `it("passes language prop through")` |
| 5 | Content panel is hidden (collapsed) by default | `it("content panel is hidden by default")` |
| 6 | Trigger button is present in the DOM | `it("renders a trigger button")` |
| 7 | `hint` text is used as the trigger button label | `it("uses hint as the trigger button label")` |
| 8 | `elementId` is applied to the element when provided | `it("applies elementId to the element")` |
| 9 | Defaults `language` to `'en'` when omitted | `it("defaults language to en when not provided")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `contentType` defaults to `'string'` when omitted | `it("contentType defaults to string when not provided")` |
| 2 | `ariaControls` is forwarded as the `aria-controls` attribute on the host element | `it("forwards ariaControls as aria-controls on the host element")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `content` via `safeHtml()` when `contentType='html'` — strips `<script>` | `it("sanitizes HTML content when contentType is html")` |
| 2 | Strips `onerror` attribute from HTML content | `it("strips onerror from HTML content")` |
| 3 | Strips `data:` URI from HTML content | `it("strips data: URI from HTML content")` |
| 4 | Passes plain text `content` without sanitization when `contentType='string'` | `it("does not sanitize plain string content")` |
| 5 | Allows safe HTML through (`<strong>`, `<a href="https:...">`) | `it("allows safe HTML through")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Clicking the trigger expands the content panel | `it("clicking trigger expands the content panel")` |
| 2 | Clicking an open trigger collapses the content panel | `it("clicking trigger again collapses the content panel")` |
| 3 | Toggle callback fires with `open: true` when opening | `it("fires toggle callback with open true when opening")` |
| 4 | Toggle callback fires with `open: false` when closing | `it("fires toggle callback with open false when closing")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Trigger button has `aria-expanded="false"` when collapsed | `it("trigger has aria-expanded false when collapsed")` |
| 3 | Trigger button has `aria-expanded="true"` after expanding | `it("trigger has aria-expanded true when expanded")` |
| 4 | Trigger button has `aria-controls` pointing to the content panel id | `it("trigger aria-controls matches content panel id")` |

## Spec Conformance

- **SEC-1D** (conditional): `content` is sanitized via `safeHtml()` only when `contentType='html'`. When `contentType='string'` (the default), the content is plain text and rendered as-is. The `safeHtml()` guard must check this flag before sanitizing.
- **WRAP-1**: `hint`, `elementId`, `language`, `ariaControls` forwarded unchanged.
