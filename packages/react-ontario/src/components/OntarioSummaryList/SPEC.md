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

## LWS Contract

### Effect Dependencies

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Re-rendering the component with a newly allocated function reference for any callback prop does not trigger a second render or an infinite render loop | `it("re-render with new callback function reference does not cause extra renders")` |
| 2 | No callback or object prop appears in a `useEffect` dependency array (primitive and ref values only) | `it("useEffect deps contain no function or object references")` |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (array of items with `key`, `value`, `actionUrl`, `actionLabel`) | `it("axe: no violations in default state")` |
| 2 | Item without `actionUrl` (text-only row, no change link rendered) | `it("axe: no violations when item has no actionUrl")` |
| 3 | Empty `summaryListItems` array (no rows rendered) | `it("axe: no violations with empty summaryListItems")` |
| 4 | `summaryListItems` provided as a JSON string | `it("axe: no violations when summaryListItems is a JSON string")` |
| 5 | `language` = `'fr'` (French labels) | `it("axe: no violations in French language mode")` |
| 6 | Multiple items (more than one row rendered simultaneously) | `it("axe: no violations with multiple summary list items")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **SEC-2**: Each `summaryListItem.actionUrl` is a navigation href that must be sanitized via `sanitizeHref()` before forwarding. The wrapper parses any JSON string input, sanitizes all `actionUrl` values, then re-serializes before forwarding to the upstream component.
- **WRAP-1**: `key`, `value`, and `actionLabel` are plain text — forwarded unchanged.

## i18n Context Contract

In a Salesforce UIBundle architecture the active locale is provided by `OntarioProvider` (or an equivalent global context such as `AppConfigProvider`), not passed per-component. The `language` prop must follow the **prop-override pattern**: read the active language from the global `OntarioContext` first, and allow an explicit `language` prop to override it.

| # | Constraint | Test(s) | Execution Tier |
|---|---|---|---|
| 1 | When `language` is omitted, the component reads the active language from `OntarioContext` (provided by `OntarioProvider`) | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| 2 | When `language` is explicitly provided, it overrides the value supplied by `OntarioContext` | `it("explicit language prop overrides OntarioContext value")` | Unit |
| 3 | Two components rendered inside the same `OntarioProvider` with no `language` prop both reflect the same context language | `it("both components reflect context language when no language prop is set")` | Unit |

## Testing Matrix

| Constraint | Category | Applicable | Test Required | Execution Tier |
|---|---|---|---|---|
| No function/object in `useEffect` deps | LWS | Yes | `it("re-render with new callback function reference does not cause extra renders")` | Unit |
| Programmatic focus via `queueMicrotask` | LWS · Focus | false | N/A — not an overlay component | — |
| Proxy `activeElement` safe | LWS · Focus | false | N/A | — |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | false | N/A — no complex blur handling | — |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | false | N/A — not a form input | — |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | false | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | false | N/A — not a form input | — |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
