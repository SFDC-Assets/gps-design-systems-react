# OntarioAside

## User Story

As a user reading an Ontario government page, I want to see supplementary information presented in a visually distinct aside panel — separate from the main content flow — so that I can easily identify related context, tips, or related links without confusing them with the primary content.

## Domain Subcomponents

- **HeadingContentType** — Controls whether `headingContent` is plain text (`'string'`) or HTML (`'html'`). When `'html'`, the heading is sanitized via `safeHtml()`.
- **HeadingLevelOptions** — Heading element level (`h2`–`h6`) for document outline hierarchy.
- **HighlightColourOptions** — Left-border accent colour token (e.g., `teal`, `blue`, `gold`).

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `headingContent` | `string` | No | — | Heading text or HTML; **HTML mode sanitized via `safeHtml()`** |
| `headingContentType` | `'string' \| 'html'` | No | `'string'` | Whether heading is plain text or HTML |
| `headingType` | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | No | `'h2'` | Heading element level; upstream defaults to `h2` when omitted |
| `content` | `string` | No | — | Body text passed as prop attribute; automatically wrapped in `<p>` by upstream component |
| `highlightColour` | `'teal' \| 'blue' \| 'gold' \| 'purple' \| string` | No | `'teal'` | Left-border accent colour; upstream confirms `gold` and `purple` are valid values |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `content` prop through | `it("passes content prop through")` |
| 3 | Passes `headingType` prop through | `it("passes headingType prop through")` |
| 4 | Passes `highlightColour` prop through | `it("passes highlightColour prop through")` |
| 5 | Renders `headingContent` text visibly when provided | `it("renders headingContent text when provided")` |
| 6 | Renders the correct heading element tag for each `headingType` value | `it("renders the correct heading element for headingType")` |
| 7 | Renders `content` text visibly in the body area | `it("renders content text in the body area")` |
| 8 | Omits the heading element when `headingContent` is not provided | `it("omits heading element when headingContent is absent")` |
| 9 | Renders slotted children alongside the `content` prop | `it("renders slotted children in the body area")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults `highlightColour` to `'teal'` when the prop is omitted | `it("defaults highlightColour to teal")` |
| 2 | Defaults `headingContentType` to `'string'` when the prop is omitted | `it("defaults headingContentType to string")` |
| 3 | Defaults `headingType` to `'h2'` when the prop is omitted | `it("defaults headingType to h2")` |
| 4 | Forwards all five props (`headingType`, `headingContentType`, `headingContent`, `highlightColour`, `content`) to the web component | `it("forwards all props to the web component")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Does not sanitize `headingContent` when `headingContentType='string'` | `it("does not sanitize plain text headingContent")` |
| 2 | Sanitizes `headingContent` via `safeHtml()` when `headingContentType='html'` — strips `<script>` | `it("sanitizes html headingContent")` |
| 3 | Sanitizes `headingContent` via `safeHtml()` when `headingContentType='html'` — strips `onerror` | `it("strips event handlers from html headingContent")` |
| 4 | HTML heading content renders as real markup (not raw tag text) after sanitization | `it("renders sanitized html headingContent as real markup")` |
| 5 | Raw HTML tags in `headingContent` are not exposed as literal text when `headingContentType='html'` | `it("does not expose raw HTML tags as literal text in headingContent")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Aside container has an accessible landmark role (`complementary` or `region`) | `it("aside container has an accessible landmark role")` |
| 3 | Heading element is associated with the aside container for screen-reader labelling | `it("heading is accessible to screen readers as the aside label")` |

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
| 2 | `headingContent` set with `headingContentType='string'` (plain text heading) | `it("axe: no violations with plain text headingContent")` |
| 3 | `headingContent` set with `headingContentType='html'` (sanitized HTML heading) | `it("axe: no violations with html headingContent")` |
| 4 | `headingType='h3'` | `it("axe: no violations with headingType h3")` |
| 5 | `headingType='h4'` | `it("axe: no violations with headingType h4")` |
| 6 | `headingType='h5'` | `it("axe: no violations with headingType h5")` |
| 7 | `headingType='h6'` | `it("axe: no violations with headingType h6")` |
| 8 | `highlightColour='teal'` (explicit default) | `it("axe: no violations with highlightColour teal")` |
| 9 | `highlightColour='blue'` | `it("axe: no violations with highlightColour blue")` |
| 10 | `highlightColour='gold'` | `it("axe: no violations with highlightColour gold")` |
| 11 | `highlightColour='purple'` | `it("axe: no violations with highlightColour purple")` |
| 12 | `content` prop set (body text via prop) | `it("axe: no violations with content prop set")` |
| 13 | Slotted children provided (body content via children) | `it("axe: no violations with slotted children")` |
| 14 | No `headingContent` (heading element omitted) | `it("axe: no violations when headingContent is absent")` |
| 15 | Both `content` prop and slotted children present simultaneously | `it("axe: no violations with both content prop and slotted children")` |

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

- **SEC-1**: Mirrors the `OntarioCallout` sanitization pattern — `safeHtml()` applied only when `headingContentType === 'html'`. Explicit plain-text mode skips sanitization.
- **WRAP-1**: `content`, `highlightColour`, `headingType` forwarded unchanged.
- **DEFAULT-1**: Upstream confirms `headingType` defaults to `'h2'` when omitted (not `undefined`). Props table updated accordingly.
- **SLOT-1**: Body content can be provided via the `content` prop attribute **or** as slotted children; both are forwarded to the upstream component. The `content` prop wraps its value in `<p>`; slot children are rendered as-is.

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
