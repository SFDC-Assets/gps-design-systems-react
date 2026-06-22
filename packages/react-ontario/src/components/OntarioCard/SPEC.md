# OntarioCard

## User Story

As a user browsing an Ontario government service or content listing, I want to see information presented in clearly structured cards with an optional image, heading, description, and action link, so that I can scan and navigate to relevant content efficiently.

## Domain Subcomponents

- **LayoutDirection** — `'vertical'` (image above) or `'horizontal'` (image beside content).
- **HorizontalImagePositionType** — For horizontal cards: `'left'` or `'right'`.
- **HorizontalImageSizeType** — For horizontal cards: `'one-third'`, `'one-half'`, or `'two-thirds'`.
- **HeaderColour** — Optional background colour for the card's header region.
- **HeadingLevel** — HTML heading level (`h1`–`h6`) for the card title.
- **URL props** — `cardLink` and `image` are both URL strings sanitized via `sanitizeHref()`.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `label` | `string` | **Yes** | — | Card title text |
| `headingLevel` | `'h1' \| 'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | **Yes** | `'h2'` | Heading element level |
| `description` | `string` | No | — | Card body text |
| `cardLink` | `string` | No | — | Card action URL; **sanitized via `sanitizeHref()`** |
| `image` | `string` | No | — | Image URL; **sanitized via `sanitizeHref()`** |
| `imageAltText` | `string` | No | `''` | Image alt text |
| `layoutDirection` | `'vertical' \| 'horizontal'` | No | `'vertical'` | Card orientation |
| `horizontalImagePositionType` | `'left' \| 'right'` | No | `'left'` | Image position (horizontal only) |
| `horizontalImageSizeType` | `'one-third' \| 'one-half' \| 'two-thirds'` | No | `'one-third'` | Image proportion (horizontal only) |
| `headerColour` | `HeaderColour` | No | — | Header region background colour |
| `ariaLabelText` | `string` | No | — | Accessible label for the card |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `label` and `headingLevel` through | `it("passes label and headingLevel through")` |
| 3 | Passes `description` through | `it("passes description through")` |
| 4 | Passes `layoutDirection` through | `it("passes layoutDirection through")` |
| 5 | Passes `headerColour` through | `it("passes headerColour through")` |
| 6 | Passes `ariaLabelText` through | `it("passes ariaLabelText through")` |
| 7 | Renders `label` as a link (`<a>`) when `cardLink` is provided | `it("renders label as a link when cardLink is provided")` |
| 8 | Renders `label` as plain text (not wrapped in `<a>`) when no `cardLink` | `it("renders label as plain text when no cardLink")` |
| 9 | Renders image element with correct `src` and `alt` when `image` and `imageAltText` are provided | `it("renders image with correct src and alt")` |
| 10 | Omits image element when `image` prop is not provided | `it("omits image when image prop is absent")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `headingLevel` defaults to `'h2'` when not provided | `it("headingLevel defaults to h2")` |
| 2 | `layoutDirection` defaults to `'vertical'` when not provided | `it("layoutDirection defaults to vertical")` |
| 3 | `horizontalImagePositionType` defaults to `'left'` when not provided | `it("horizontalImagePositionType defaults to left")` |
| 4 | `horizontalImageSizeType` defaults to `'one-third'` when not provided | `it("horizontalImageSizeType defaults to one-third")` |
| 5 | `imageAltText` defaults to empty string when not provided | `it("imageAltText defaults to empty string")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `cardLink` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes cardLink href")` |
| 2 | Sanitizes `cardLink` via `sanitizeHref()` — blocks `data:` | `it("blocks data: cardLink")` |
| 3 | Allows `https:` `cardLink` unchanged | `it("allows https cardLink")` |
| 4 | Sanitizes `image` via `sanitizeHref()` — blocks `data:` image URI | `it("sanitizes image URL")` |
| 5 | Allows `https:` `image` URL unchanged | `it("allows https image URL")` |
| 6 | Omits sanitized prop when original is undefined | `it("handles undefined cardLink safely")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations with image and link | `it("has no axe violations with image and link")` |
| 3 | `ariaLabelText` is applied as `aria-label` on the card element when provided | `it("applies ariaLabelText as aria-label")` |

## Spec Conformance

- **SEC-1**: Both `cardLink` and `image` are URL props. `sanitizeHref()` is applied to each before forwarding. `image` is a resource URL, not an anchor href, but `data:` image URIs are a known phishing/exfiltration vector and should be blocked by the same allowlist.
- **WRAP-1**: All non-URL props forwarded unchanged.
