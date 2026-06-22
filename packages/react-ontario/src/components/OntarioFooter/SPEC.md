# OntarioFooter

## User Story

As a user at the bottom of an Ontario government page, I want to see a consistent footer with required legal links (accessibility, privacy, terms of use) and optional social media links, so that I can navigate to supporting information and trust the page's official status.

## Domain Subcomponents

- **OntarioFooterType** — `default` (single row of links) or `expanded` (two- or three-column layout with additional content).
- **FooterLinks** — Required legal links: `accessibilityLink`, `privacyLink`, `contactLink`, `termsOfUseLink`, `printerLink`. Each is a URL string sanitized via `sanitizeHref()`.
- **FooterSocialLinksProps** — Optional social media links: `facebook`, `twitter`, `instagram`, `youtube`. Each URL is sanitized.
- **TwoColumnOptions / ThreeColumnOptions** — Rich column content for expanded footers; any link `href` values within columns are sanitized.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `type` | `'default' \| 'expanded'` | No | `'default'` | Footer layout style |
| `footerLinks` | `FooterLinks \| string` | No | — | Legal links; **all URL values sanitized** |
| `socialLinks` | `FooterSocialLinksProps \| string` | No | — | Social media links; **all URL values sanitized** |
| `twoColumnOptions` | `TwoColumnOptions \| string` | No | — | Two-column expanded content |
| `threeColumnOptions` | `ThreeColumnOptions \| string` | No | — | Three-column expanded content |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `assetBasePath` | `string` | No | — | Base path for design system assets |
| `topMargin` | `boolean` | No | `true` | Adds 5rem top margin when true |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `type` prop through | `it("passes type prop through")` |
| 3 | Passes `language` prop through | `it("passes language prop through")` |
| 4 | Passes `topMargin` prop through | `it("passes topMargin prop through")` |
| 5 | Passes `assetBasePath` prop through | `it("passes assetBasePath prop through")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes each URL in `footerLinks` — blocks `javascript:` | `it("sanitizes footerLinks URLs")` |
| 2 | Sanitizes each URL in `socialLinks` — blocks `javascript:` | `it("sanitizes socialLinks URLs")` |
| 3 | Allows `https:` URLs unchanged in footer and social links | `it("allows https URLs in footer links")` |
| 4 | Accepts `footerLinks` as a JSON string (parses before sanitizing) | `it("accepts footerLinks as JSON string")` |
| 5 | Accepts `socialLinks` as a JSON string (parses before sanitizing) | `it("accepts socialLinks as JSON string")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **SEC-1**: All URL-valued properties within `footerLinks`, `socialLinks`, `twoColumnOptions`, and `threeColumnOptions` are sanitized before forwarding. When props are passed as JSON strings, the wrapper parses, sanitizes, and re-serializes — preserving the upstream component's JSON-string input contract.
- **WRAP-1**: Non-URL props (`type`, `language`, `topMargin`, `assetBasePath`) are forwarded unchanged.
