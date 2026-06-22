# OntarioPageAlert

## User Story

As a user on an Ontario government page, I want to see a clearly styled page-level alert that communicates important information, warnings, errors, or success states, so that I can take appropriate action or understand the current system status.

## Domain Subcomponents

- **PageAlertType** — Maps four severity levels (`informational`, `warning`, `success`, `error`) to distinct Ontario Design System visual styles and ARIA semantics.
- **Sanitized content** — `content` accepts a string that may contain admin-authored HTML markup; it is sanitized via `safeHtml()` before being forwarded to the upstream component to prevent XSS.
- **Slot-based content** — When `content` prop is omitted, React children are forwarded as slot content to the upstream component's `<slot>` fallback path. Children are NOT sanitized by our wrapper (consumer is responsible).

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `type` | `'informational' \| 'warning' \| 'success' \| 'error'` | No | `'informational'` | Alert severity. Invalid values fall back to `'informational'` with a console warning (upstream behaviour). |
| `heading` | `string` | No | — | Alert heading text. When omitted, the upstream component renders an empty heading element — not an error. |
| `content` | `string` | No | — | Alert body string; **sanitized via `safeHtml()`** before being forwarded as the `content` attribute. Upstream wraps this value in a `<p>` element. Mutually exclusive with slot children — when both are provided, `content` prop takes precedence (upstream behaviour). |
| `children` | `ReactNode` | No | — | Forwarded as slot children when `content` prop is absent. Upstream renders children via `<slot>`. Not sanitized by our wrapper. |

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
| 9 | Renders React children as slot content when `content` prop is absent | `it("renders children as slot content when content prop is absent")` |
| 10 | When `heading` is omitted, component renders without error | `it("renders without heading without crashing")` |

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
| 8 | When `content` prop and children are both provided, `content` prop takes precedence (upstream renders `content` in `<p>`, ignores slot) | `it("content prop takes precedence over children when both provided")` |
| 9 | Invalid `type` value is still forwarded; upstream falls back to `informational` with console warning | `it("forwards invalid type value and upstream falls back to informational")` |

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
| 6 | No axe violations when content is delivered via slot children (no `content` prop) | `it("has no axe violations with slot children")` |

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
| 1 | Default (no optional props set) | `it("axe: no violations in default state")` |
| 2 | type=informational | `it("axe: no violations with type informational")` |
| 3 | type=warning | `it("axe: no violations with type warning")` |
| 4 | type=success | `it("axe: no violations with type success")` |
| 5 | type=error | `it("axe: no violations with type error")` |
| 6 | heading provided | `it("axe: no violations with heading set")` |
| 7 | content prop provided (sanitized HTML body) | `it("axe: no violations with content prop set")` |
| 8 | slot children provided (no content prop) | `it("axe: no violations with slot children")` |
| 9 | heading and content both provided | `it("axe: no violations with heading and content")` |
| 10 | content contains safe inline HTML (e.g. `<strong>`, `<a>`) | `it("axe: no violations with inline HTML in content")` |
| 11 | aria-label provided on root element | `it("axe: no violations with aria-label set")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

### Lazy Sanitization

| # | Constraint | Test(s) |
|---|---|---|
| 1 | DOMPurify is not instantiated at module evaluation time — it is initialised lazily on the first call that needs it | `it("DOMPurify is not instantiated at module load when window is unavailable")` |
| 2 | Importing the component in a headless environment where `window.document` is unavailable does not throw | `it("component module does not throw when window.document is unavailable at import time")` |

## Spec Conformance

- **SEC-1**: `content` is sanitized by our wrapper via `safeHtml()` before being forwarded to the upstream component as the `content` attribute. The upstream Stencil component accepts a raw string and renders it inside a `<p>` element — sanitization is our responsibility.
- **WRAP-1**: `type` and `heading` are forwarded unchanged.
- **WRAP-2**: `children` (React slot content) are forwarded unchanged when `content` prop is absent. The upstream component's `renderContent()` method uses `<slot>` as a fallback when its `content` prop is falsy, so React children flow through to that slot naturally. Our wrapper does not sanitize slot children.
- **WRAP-3**: The upstream component has two mutually exclusive content paths: (a) `content` prop set → upstream renders `<p>{content}</p>` in the body; (b) `content` prop absent → upstream renders `<slot>` and children flow through. When our wrapper receives both `content` prop and React children, it should forward `content` and let upstream's precedence rule apply.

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
| Lazy DOMPurify init | Platform · Security | true | `it("DOMPurify is not instantiated at module load when window is unavailable")` | Unit |
| Controlled state only | Platform · Form | false | N/A — not a form input | — |
