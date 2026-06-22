# OntarioCallout

## User Story

As a user reading an Ontario government page, I want important supplementary information highlighted in a visually distinct callout box, so that I notice and understand key facts, warnings, or tips without losing my place in the main content.

## Domain Subcomponents

- **HeadingContentType** — Controls whether `headingContent` is rendered as plain text (`'string'`) or HTML (`'html'`). When `'html'`, the value is sanitized via `safeHtml()`.
- **HeadingLevelOptions** — Controls the HTML heading level (`h2`–`h6`) used for the callout heading, maintaining document outline hierarchy.
- **HighlightColourOptions** — The left-border accent colour: `teal`, `blue`, `green`, `gold`, `red`, `purple`, and other Ontario Design System colour tokens.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `headingContent` | `string` | No | — | Heading text or HTML (see `headingContentType`); **HTML mode sanitized via `safeHtml()`**; when omitted the heading element is not rendered at all |
| `headingContentType` | `'string' \| 'html'` | No | `'string'` | Whether heading is plain text or HTML |
| `headingType` | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | No | `'h2'` | Heading element level; upstream defaults to `h2` when omitted |
| `content` | `string` | No | — | Body text content |
| `highlightColour` | `'teal' \| 'blue' \| 'green' \| 'gold' \| 'red' \| 'purple' \| string` | No | `'teal'` | Left-border accent colour |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `headingContent` through in string mode | `it("passes headingContent in string mode")` |
| 3 | Passes `content` prop through | `it("passes content prop through")` |
| 4 | Passes `headingType` prop through | `it("passes headingType prop through")` |
| 5 | Passes `highlightColour` prop through | `it("passes highlightColour prop through")` |
| 6 | `headingContent` text is visible in the rendered output | `it("renders headingContent text visibly in the DOM")` |
| 7 | `content` text is visible in the rendered output | `it("renders content text visibly in the DOM")` |
| 8 | The correct heading element level (`headingType`) appears in the DOM | `it("renders the specified headingType element in the DOM")` |
| 9 | `headingType` defaults to `'h2'` when not provided | `it("defaults headingType to h2 when omitted")` |
| 10 | Heading element is not rendered when `headingContent` is omitted | `it("does not render a heading when headingContent is omitted")` |

### Props / Variants

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `headingContentType='string'` through unchanged | `it("passes string headingContentType through")` |
| 2 | Sanitizes `headingContent` when `headingContentType='html'` | `it("sanitizes headingContent when type is html")` |
| 3 | Passes `headingContentType='html'` through after sanitization | `it("passes html headingContentType through after sanitization")` |
| 4 | `highlightColour` defaults to `'teal'` when not provided | `it("defaults highlightColour to teal when omitted")` |
| 5 | `headingContentType` defaults to `'string'` when not provided | `it("defaults headingContentType to string when omitted")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Does NOT sanitize `headingContent` when `headingContentType='string'` (plain text, no XSS risk) | `it("does not sanitize plain text headingContent")` |
| 2 | Sanitizes `headingContent` via `safeHtml()` when `headingContentType='html'` — strips `<script>` | `it("strips script tags from html headingContent")` |
| 3 | Sanitizes `headingContent` via `safeHtml()` when `headingContentType='html'` — strips `onerror` | `it("strips event handlers from html headingContent")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `headingContentType='html'` | `it("has no axe violations in html heading mode")` |
| 3 | No axe violations when `headingType` and `content` are both provided | `it("has no axe violations with headingType and content")` |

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
| 2 | `headingContent` provided, `headingContentType='string'` | `it("axe: no violations with headingContent in string mode")` |
| 3 | `headingContentType='html'` with sanitized HTML heading | `it("axe: no violations with headingContentType html")` |
| 4 | `headingType='h3'` (non-default heading level) | `it("axe: no violations with headingType h3")` |
| 5 | `headingType='h4'` | `it("axe: no violations with headingType h4")` |
| 6 | `headingType='h5'` | `it("axe: no violations with headingType h5")` |
| 7 | `headingType='h6'` | `it("axe: no violations with headingType h6")` |
| 8 | `highlightColour='blue'` | `it("axe: no violations with highlightColour blue")` |
| 9 | `highlightColour='green'` | `it("axe: no violations with highlightColour green")` |
| 10 | `highlightColour='gold'` | `it("axe: no violations with highlightColour gold")` |
| 11 | `highlightColour='red'` | `it("axe: no violations with highlightColour red")` |
| 12 | `highlightColour='purple'` | `it("axe: no violations with highlightColour purple")` |
| 13 | `headingContent` omitted (no heading element rendered) | `it("axe: no violations when headingContent is omitted")` |
| 14 | `content` provided with heading | `it("axe: no violations with both headingContent and content")` |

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

- **SEC-1**: Sanitization is conditional on `headingContentType`. When `'string'`, the heading is plain text and `safeHtml()` is not called (it would be a no-op anyway but skipping it keeps the wrapper's intent explicit). When `'html'`, `headingContent` is passed through `safeHtml()` before forwarding to the upstream component.
- **WRAP-1**: `content`, `highlightColour`, `headingType`, and all other props are forwarded unchanged.
- **WRAP-2**: When `headingContent` is omitted, the wrapper passes no value for that prop; the upstream component suppresses the heading element entirely. The wrapper does not inject a fallback.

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
