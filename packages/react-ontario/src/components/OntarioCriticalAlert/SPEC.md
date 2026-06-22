# OntarioCriticalAlert

## User Story

As a user on an Ontario government site, I want to be immediately alerted to a critical system-wide issue (such as a service outage or emergency) via a prominent banner, so that I understand the situation before interacting with the service.

## Domain Subcomponents

- **Sanitized content** — `content` accepts a string or `HTMLElement` that may contain admin-authored HTML; when a string is provided it is sanitized via `safeHtml()` before being forwarded. `HTMLElement` values are passed through unchanged (the caller owns the DOM node).

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `content` | `string \| HTMLElement` | No | — | Alert body; **string content sanitized via `safeHtml()`**; **overrides any inner element text/children when set** |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Renders with `content` string prop passed through | `it("renders with content string")` |
| 3 | Mounts a root element into the DOM (structural rendering check) | `it("mounts a root element into the DOM")` |
| 4 | Rendered content text is visible in the document | `it("rendered content text is visible in the document")` |
| 5 | Does not crash when `content` is `undefined` | `it("does not crash when content is undefined")` |
| 6 | Does not crash when `content` is `null` | `it("does not crash when content is null")` |
| 7 | `content` prop forwarded value overrides any inner children/slot text passed alongside it | `it("content prop overrides inner children text")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes string `content` via `safeHtml()` — strips `<script>` tags | `it("sanitizes string content via safeHtml")` |
| 2 | Sanitizes string `content` — strips inline event handlers (`onerror`) | `it("strips event handler attributes from content")` |
| 3 | Passes safe HTML string through unchanged | `it("passes safe HTML string through")` |
| 4 | Passes `HTMLElement` content through without sanitizing (caller owns node) | `it("passes HTMLElement content through unchanged")` |
| 5 | Returns empty string from `safeHtml()` when `content` is empty string | `it("handles empty string content safely")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `content` is provided | `it("has no axe violations with content")` |
| 3 | Alert container has `role="alert"` so assistive technology announces it assertively | `it("alert container has role=alert")` |
| 4 | Outer live region wrapper has `aria-live="assertive"` | `it("outer live region has aria-live=assertive")` |
| 5 | Outer live region wrapper has `aria-atomic="true"` | `it("outer live region has aria-atomic=true")` |

## Spec Conformance

- **SEC-1**: String `content` is sanitized by our wrapper via `safeHtml()` before forwarding. `HTMLElement` instances are passed through unchanged — the caller who created the DOM node is responsible for its safety.
- **WRAP-1**: The component has a single prop; the only logic in the wrapper is the `typeof content === 'string'` guard before sanitization.
- **PROP-OVERRIDE-1**: When the `content` prop is set alongside inner children/slot text, the `content` prop value is forwarded to the web component and takes precedence. Our wrapper forwards only the sanitized `content` prop value; it does not manage child slot content.
