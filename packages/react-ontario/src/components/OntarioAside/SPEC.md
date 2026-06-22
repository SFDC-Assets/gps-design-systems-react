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
| `headingType` | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | No | — | Heading element level |
| `content` | `string` | No | — | Body text; automatically wrapped in `<p>` by upstream component |
| `highlightColour` | `string` | No | `'teal'` | Left-border accent colour |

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

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults `highlightColour` to `'teal'` when the prop is omitted | `it("defaults highlightColour to teal")` |
| 2 | Defaults `headingContentType` to `'string'` when the prop is omitted | `it("defaults headingContentType to string")` |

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

## Spec Conformance

- **SEC-1**: Mirrors the `OntarioCallout` sanitization pattern — `safeHtml()` applied only when `headingContentType === 'html'`. Explicit plain-text mode skips sanitization.
- **WRAP-1**: `content`, `highlightColour`, `headingType` forwarded unchanged.
