# OntarioPageAlert

## User Story

As a user on an Ontario government page, I want to see a clearly styled page-level alert that communicates important information, warnings, errors, or success states, so that I can take appropriate action or understand the current system status.

## Domain Subcomponents

- **PageAlertType** — Maps four severity levels (`informational`, `warning`, `success`, `error`) to distinct Ontario Design System visual styles and ARIA semantics.
- **Sanitized content** — `content` accepts a string that may contain admin-authored HTML markup; it is sanitized via `safeHtml()` before being rendered to prevent XSS.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `type` | `'informational' \| 'warning' \| 'success' \| 'error'` | No | `'informational'` | Alert severity |
| `heading` | `string` | No | — | Alert heading text |
| `content` | `string` | No | — | Alert body; **may contain HTML — sanitized via `safeHtml()`** |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `type` prop through | `it("passes type prop through")` |
| 3 | Passes `heading` prop through | `it("passes heading prop through")` |
| 4 | Renders content when `content` prop is provided | `it("renders with content prop")` |
| 5 | Defaults to `informational` type when `type` prop is omitted | `it("defaults to informational type")` |
| 6 | Heading text is visible in the rendered output | `it("renders heading text in DOM")` |
| 7 | Content HTML is rendered into the DOM | `it("renders content HTML into DOM")` |
| 8 | Root alert element is present in the document | `it("renders root alert element")` |

### Props / Variants

| # | Task | Test(s) |
|---|------|---------|
| 1 | Accepts `informational` type | `it("accepts informational type")` |
| 2 | Accepts `warning` type | `it("accepts warning type")` |
| 3 | Accepts `success` type | `it("accepts success type")` |
| 4 | Accepts `error` type | `it("accepts error type")` |
| 5 | Passes `data-testid` through to the root element | `it("passes data-testid through to root element")` |
| 6 | Passes `aria-label` through to the root element | `it("passes aria-label through to root element")` |
| 7 | Merges consumer `className` with Ontario Design System classes | `it("merges consumer className with ODS classes")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `content` via `safeHtml()` — strips `<script>` tags | `it("sanitizes content via safeHtml")` |
| 2 | Sanitizes `content` via `safeHtml()` — strips `javascript:` href in content HTML | `it("sanitizes javascript: href in content HTML")` |
| 3 | Passes safe HTML through unchanged in `content` | `it("passes safe HTML content through")` |
| 4 | Returns empty string from `safeHtml()` when `content` is empty | `it("handles empty content safely")` |
| 5 | Strips `onfocus` inline event attribute from `content` HTML | `it("strips onfocus attribute from content HTML")` |
| 6 | Strips `onkeydown` inline event attribute from `content` HTML | `it("strips onkeydown attribute from content HTML")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations for `error` type | `it("has no axe violations for error type")` |
| 3 | Uses `role="alert"` for `error` type | `it("uses role=alert for error type")` |
| 4 | Uses `role="status"` for `informational` type | `it("uses role=status for informational type")` |
| 5 | No axe violations when both `heading` and `content` are provided | `it("has no axe violations with heading and content")` |

## Spec Conformance

- **SEC-1**: `content` is sanitized by our wrapper via `safeHtml()` before being forwarded to the upstream component. The upstream Stencil component accepts a raw string and renders it as HTML — sanitization is our responsibility.
- **WRAP-1**: `type` and `heading` are forwarded unchanged.
