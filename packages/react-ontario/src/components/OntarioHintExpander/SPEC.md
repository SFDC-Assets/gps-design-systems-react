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
| `elementId` | `string` | No | — | Sets `id` on the element |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `hint` through | `it("passes hint prop through")` |
| 3 | Passes plain text `content` through unchanged | `it("passes plain text content through")` |
| 4 | Passes `language` through | `it("passes language prop through")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `content` via `safeHtml()` when `contentType='html'` — strips `<script>` | `it("sanitizes HTML content when contentType is html")` |
| 2 | Strips `onerror` attribute from HTML content | `it("strips onerror from HTML content")` |
| 3 | Strips `data:` URI from HTML content | `it("strips data: URI from HTML content")` |
| 4 | Passes plain text `content` without sanitization when `contentType='string'` | `it("does not sanitize plain string content")` |
| 5 | Allows safe HTML through (`<strong>`, `<a href="https:...">`) | `it("allows safe HTML through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **SEC-1D** (conditional): `content` is sanitized via `safeHtml()` only when `contentType='html'`. When `contentType='string'` (the default), the content is plain text and rendered as-is. The `safeHtml()` guard must check this flag before sanitizing.
- **WRAP-1**: `hint`, `elementId`, `language` forwarded unchanged.
