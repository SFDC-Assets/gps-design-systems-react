# OntarioHeader

## User Story

As a user visiting an Ontario government site, I want to see a consistent header with the correct branding, primary navigation, and language toggle, so that I can trust I am on an official government service and navigate it efficiently.

## Domain Subcomponents

- **OntarioHeaderType** — Controls the visual header style: `ontario` (branding only), `application` (custom app title + nav), `serviceOntario` (Service Ontario branding).
- **ApplicationHeaderInfo** — Object containing `title`, `href` (sanitized), and `maxSubheaderLinks` for application-mode headers.
- **LanguageToggleOptions** — Links for English/French toggles; both `englishLink` and `frenchLink` are URL values sanitized via `sanitizeHref()`.
- **MenuItem** — Navigation item with a `label` and `href` (sanitized); may be nested.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `type` | `'ontario' \| 'application' \| 'serviceOntario'` | No | `'application'` | Header style |
| `applicationHeaderInfo` | `ApplicationHeaderInfo \| string` | No | — | App title, href, max links; **`href` sanitized** |
| `languageToggleOptions` | `LanguageToggleOptions \| string` | No | — | En/Fr links; **both URLs sanitized** |
| `menuItems` | `MenuItem[] \| string` | No | — | Primary nav items; **item `href` sanitized** |
| `signInMenuItems` | `MenuItem[] \| string` | No | — | Sign-in menu items; **item `href` sanitized** |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `assetBasePath` | `string` | No | — | Base path for design system assets |
| `disableDynamicMenu` | `boolean` | No | `false` | Disable remote menu fetching |
| `customLanguageToggle` | `(event: Event) => void` | No | — | Custom language toggle handler |
| `customSignInToggle` | `(event: Event) => void` | No | — | Custom sign-in toggle handler |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `type` prop through | `it("passes type prop through")` |
| 3 | Passes `language` prop through | `it("passes language prop through")` |
| 4 | Passes `assetBasePath` prop through | `it("passes assetBasePath prop through")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `applicationHeaderInfo.href` — blocks `javascript:` | `it("sanitizes applicationHeaderInfo.href")` |
| 2 | Sanitizes `languageToggleOptions.englishLink` — blocks `javascript:` | `it("sanitizes languageToggleOptions.englishLink")` |
| 3 | Sanitizes `languageToggleOptions.frenchLink` — blocks `javascript:` | `it("sanitizes languageToggleOptions.frenchLink")` |
| 4 | Sanitizes `href` on each item in `menuItems` | `it("sanitizes menuItems href values")` |
| 5 | Sanitizes `href` on each item in `signInMenuItems` | `it("sanitizes signInMenuItems href values")` |
| 6 | Allows `https:` URLs unchanged in all link props | `it("allows https URLs in header links")` |
| 7 | Accepts `applicationHeaderInfo` as a JSON string (parses before sanitizing) | `it("accepts applicationHeaderInfo as JSON string")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customLanguageToggle` handler through | `it("passes customLanguageToggle handler through")` |
| 2 | Passes `customSignInToggle` handler through | `it("passes customSignInToggle handler through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **SEC-1**: `applicationHeaderInfo`, `languageToggleOptions`, `menuItems`, and `signInMenuItems` are all deeply traversed for URL-valued string properties before being forwarded to the upstream component. When these props are passed as JSON strings, the wrapper parses them, sanitizes the URLs, and re-serializes before forwarding — preserving the upstream component's JSON-string input contract.
- **WRAP-1**: Non-URL props are forwarded unchanged.
