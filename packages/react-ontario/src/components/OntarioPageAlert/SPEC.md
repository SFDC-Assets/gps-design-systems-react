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

### Props / Variants

| # | Task | Test(s) |
|---|------|---------|
| 1 | Accepts `informational` type | `it("accepts informational type")` |
| 2 | Accepts `warning` type | `it("accepts warning type")` |
| 3 | Accepts `success` type | `it("accepts success type")` |
| 4 | Accepts `error` type | `it("accepts error type")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `content` via `safeHtml()` — strips `<script>` tags | `it("sanitizes content via safeHtml")` |
| 2 | Sanitizes `content` via `safeHtml()` — strips `javascript:` href in content HTML | `it("sanitizes javascript: href in content HTML")` |
| 3 | Passes safe HTML through unchanged in `content` | `it("passes safe HTML content through")` |
| 4 | Returns empty string from `safeHtml()` when `content` is empty | `it("handles empty content safely")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations for `error` type | `it("has no axe violations for error type")` |

## Spec Conformance

- **SEC-1**: `content` is sanitized by our wrapper via `safeHtml()` before being forwarded to the upstream component. The upstream Stencil component accepts a raw string and renders it as HTML — sanitization is our responsibility.
- **WRAP-1**: `type` and `heading` are forwarded unchanged.
