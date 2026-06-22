# OntarioSummaryList

## User Story

As a user reviewing answers before submitting an Ontario government form, I want to see a structured summary of all my responses with change links so that I can confirm my answers are correct and navigate back to correct any mistakes.

## Domain Subcomponents

- **SummaryListItem** — A single row: `key` (question label), `value` (user's answer), `actionUrl` (URL of the page to revisit; **sanitized via `sanitizeHref()`**), `actionLabel` (accessible link text).

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `summaryListItems` | `SummaryListItem[] \| string` | **Yes** | — | Summary rows or JSON string |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `summaryListItems` | `it("renders without crashing")` |
| 2 | Passes `language` through | `it("passes language prop through")` |
| 3 | Accepts `summaryListItems` as a JSON string | `it("accepts summaryListItems as JSON string")` |
| 4 | Wrapper element is present in the DOM after render | `it("renders the summary list wrapper element")` |
| 5 | Renders all items — each row's `key` and `value` appear in the DOM | `it("renders all item key and value text")` |
| 6 | Renders an empty array without crashing and produces no rows | `it("renders empty summaryListItems array without crashing")` |
| 7 | An item without `actionUrl` renders without a change link | `it("renders item without actionUrl as text-only row")` |
| 8 | When `language` is omitted, English labels are rendered by default | `it("renders English labels when language prop is absent")` |
| 9 | When `language` is `'fr'`, French labels are rendered | `it("renders French labels when language is fr")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes all `summaryListItems[*].actionUrl` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes all actionUrl values")` |
| 2 | Sanitizes `actionUrl` — blocks `data:` | `it("blocks data: actionUrl")` |
| 3 | Allows `https:` `actionUrl` unchanged | `it("allows https actionUrl unchanged")` |
| 4 | Allows relative `actionUrl` unchanged | `it("allows relative actionUrl unchanged")` |
| 5 | Sanitizes when `summaryListItems` is provided as a JSON string | `it("sanitizes hrefs in JSON string input")` |
| 6 | `value` (user answer) is plain text — not treated as HTML | `it("does not sanitize value field as HTML")` |
| 7 | HTML markup in `key` is rendered as literal text, not as DOM elements | `it("renders key containing HTML tags as plain text")` |
| 8 | HTML markup in `actionLabel` is rendered as literal text, not as DOM elements | `it("renders actionLabel containing HTML tags as plain text")` |
| 9 | XSS payload in `value` does not inject a script element | `it("does not inject script from value XSS payload")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Summary list uses `<dl>` / `<dt>` / `<dd>` semantic structure | `it("renders semantic dl dt dd structure")` |
| 3 | Change link has accessible text from `actionLabel` | `it("change link has accessible text from actionLabel")` |
| 4 | No axe violations when `language` is `'fr'` | `it("has no axe accessibility violations in French")` |

## Spec Conformance

- **SEC-2**: Each `summaryListItem.actionUrl` is a navigation href that must be sanitized via `sanitizeHref()` before forwarding. The wrapper parses any JSON string input, sanitizes all `actionUrl` values, then re-serializes before forwarding to the upstream component.
- **WRAP-1**: `key`, `value`, and `actionLabel` are plain text — forwarded unchanged.
