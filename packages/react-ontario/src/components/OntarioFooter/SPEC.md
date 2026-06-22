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
| 6 | Renders with `type="expanded"` without crashing | `it("renders expanded type without crashing")` |
| 7 | Renders `footerLinks` content when provided | `it("renders footerLinks content")` |
| 8 | Renders `socialLinks` content when provided | `it("renders socialLinks content")` |
| 9 | Renders `twoColumnOptions` content in expanded layout | `it("renders twoColumnOptions content in expanded layout")` |
| 10 | Renders `threeColumnOptions` content in expanded layout | `it("renders threeColumnOptions content in expanded layout")` |
| 11 | Does not render social links section when `socialLinks` is omitted | `it("omits social links section when socialLinks not provided")` |
| 12 | Renders French UI labels when `language="fr"` | `it("renders French labels when language is fr")` |
| 13 | Renders English UI labels when `language="en"` (default) | `it("renders English labels when language is en")` |
| 14 | Applies top-margin style when `topMargin=true` (default) | `it("applies top margin when topMargin is true")` |
| 15 | Does not apply top-margin style when `topMargin=false` | `it("does not apply top margin when topMargin is false")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults `type` to `"default"` when prop is omitted | `it("defaults type to default when omitted")` |
| 2 | Defaults `language` to `"en"` when prop is omitted | `it("defaults language to en when omitted")` |
| 3 | Defaults `topMargin` to `true` when prop is omitted | `it("defaults topMargin to true when omitted")` |
| 4 | Accepts `twoColumnOptions` as a JSON string | `it("accepts twoColumnOptions as JSON string")` |
| 5 | Accepts `threeColumnOptions` as a JSON string | `it("accepts threeColumnOptions as JSON string")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes each URL in `footerLinks` — blocks `javascript:` | `it("sanitizes footerLinks URLs")` |
| 2 | Sanitizes each URL in `socialLinks` — blocks `javascript:` | `it("sanitizes socialLinks URLs")` |
| 3 | Allows `https:` URLs unchanged in footer and social links | `it("allows https URLs in footer links")` |
| 4 | Accepts `footerLinks` as a JSON string (parses before sanitizing) | `it("accepts footerLinks as JSON string")` |
| 5 | Accepts `socialLinks` as a JSON string (parses before sanitizing) | `it("accepts socialLinks as JSON string")` |
| 6 | Sanitizes URLs in `twoColumnOptions` column link hrefs — blocks `javascript:` | `it("sanitizes twoColumnOptions link hrefs")` |
| 7 | Sanitizes URLs in `threeColumnOptions` column link hrefs — blocks `javascript:` | `it("sanitizes threeColumnOptions link hrefs")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations in expanded state with two-column options | `it("has no axe violations in expanded two-column layout")` |
| 3 | No axe violations when social links are present | `it("has no axe violations with social links")` |
| 4 | Each rendered footer link has a non-empty `href` attribute | `it("footer links have non-empty href attributes")` |
| 5 | Each rendered footer link `href` is a valid absolute URL (starts with `https://`) after sanitization | `it("footer links have valid https href after sanitization")` |
| 6 | Social media links have descriptive accessible labels (aria-label or visible text) | `it("social media links have accessible labels")` |

## Spec Conformance

- **SEC-1**: All URL-valued properties within `footerLinks`, `socialLinks`, `twoColumnOptions`, and `threeColumnOptions` are sanitized before forwarding. When props are passed as JSON strings, the wrapper parses, sanitizes, and re-serializes — preserving the upstream component's JSON-string input contract.
- **WRAP-1**: Non-URL props (`type`, `language`, `topMargin`, `assetBasePath`) are forwarded unchanged.
