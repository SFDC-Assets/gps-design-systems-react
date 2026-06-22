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

## Spec Conformance

- **SEC-1**: Sanitization is conditional on `headingContentType`. When `'string'`, the heading is plain text and `safeHtml()` is not called (it would be a no-op anyway but skipping it keeps the wrapper's intent explicit). When `'html'`, `headingContent` is passed through `safeHtml()` before forwarding to the upstream component.
- **WRAP-1**: `content`, `highlightColour`, `headingType`, and all other props are forwarded unchanged.
- **WRAP-2**: When `headingContent` is omitted, the wrapper passes no value for that prop; the upstream component suppresses the heading element entirely. The wrapper does not inject a fallback.
