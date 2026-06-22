# OntarioCallout

## User Story

As a user reading an Ontario government page, I want important supplementary information highlighted in a visually distinct callout box, so that I notice and understand key facts, warnings, or tips without losing my place in the main content.

## Domain Subcomponents

- **HeadingContentType** — Controls whether `headingContent` is rendered as plain text (`'string'`) or HTML (`'html'`). When `'html'`, the value is sanitized via `safeHtml()`.
- **HeadingLevelOptions** — Controls the HTML heading level (`h2`–`h6`) used for the callout heading, maintaining document outline hierarchy.
- **HighlightColourOptions** — The left-border accent colour: `teal`, `blue`, `green`, `gold`, `red`, and other Ontario Design System colour tokens.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `headingContent` | `string` | No | — | Heading text or HTML (see `headingContentType`); **HTML mode sanitized via `safeHtml()`** |
| `headingContentType` | `'string' \| 'html'` | No | `'string'` | Whether heading is plain text or HTML |
| `headingType` | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | No | — | Heading element level |
| `content` | `string` | No | — | Body text content |
| `highlightColour` | `'teal' \| 'blue' \| 'green' \| 'gold' \| 'red' \| string` | No | `'teal'` | Left-border accent colour |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `headingContent` through in string mode | `it("passes headingContent in string mode")` |
| 3 | Passes `content` prop through | `it("passes content prop through")` |
| 4 | Passes `headingType` prop through | `it("passes headingType prop through")` |
| 5 | Passes `highlightColour` prop through | `it("passes highlightColour prop through")` |

### Props / Variants

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `headingContentType='string'` through unchanged | `it("passes string headingContentType through")` |
| 2 | Sanitizes `headingContent` when `headingContentType='html'` | `it("sanitizes headingContent when type is html")` |
| 3 | Passes `headingContentType='html'` through after sanitization | `it("passes html headingContentType through after sanitization")` |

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

## Spec Conformance

- **SEC-1**: Sanitization is conditional on `headingContentType`. When `'string'`, the heading is plain text and `safeHtml()` is not called (it would be a no-op anyway but skipping it keeps the wrapper's intent explicit). When `'html'`, `headingContent` is passed through `safeHtml()` before forwarding to the upstream component.
- **WRAP-1**: `content`, `highlightColour`, `headingType`, and all other props are forwarded unchanged.
