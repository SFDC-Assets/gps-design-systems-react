# OntarioHeader

## User Story

As a user visiting an Ontario government site, I want to see a consistent header with the correct branding, primary navigation, and language toggle, so that I can trust I am on an official government service and navigate it efficiently.

## Domain Subcomponents

- **OntarioHeaderType** — Controls the visual header style: `ontario` (branding only), `application` (custom app title + nav), `serviceOntario` (Service Ontario branding).
- **ApplicationHeaderInfo** — Object containing `title`, optional `href` (sanitized), and optional `maxSubheaderLinks` (shape: `{ desktop?: number; tablet?: number; mobile?: number }`) for application-mode headers. When `href` is absent the title renders as plain text rather than a link.
- **LanguageToggleOptions** — Links for English/French toggles; both `englishLink` and `frenchLink` are URL values sanitized via `sanitizeHref()`.
- **MenuItem** — Navigation item with a `title` (not `label`) and `href` (sanitized); may carry optional `linkIsActive`, `description`, `disabled`, `icon`, and `onClickHandler` fields. The wrapper must forward `onClickHandler` to the underlying element so per-item click callbacks fire correctly.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `type` | `'ontario' \| 'application' \| 'serviceOntario'` | No | `'application'` | Header style |
| `applicationHeaderInfo` | `ApplicationHeaderInfo \| string` | No | — | App title, optional href, optional maxSubheaderLinks; **`href` sanitized** |
| `languageToggleOptions` | `LanguageToggleOptions \| string` | No | — | En/Fr links; **both URLs sanitized** |
| `menuItems` | `MenuItem[] \| string` | No | — | Primary nav items; each item uses `title` (not `label`) and `href`; **item `href` sanitized**; items may carry `onClickHandler`, `linkIsActive`, `description`, `disabled`, `icon` |
| `signInMenuItems` | `MenuItem[] \| string` | No | — | Sign-in menu items; same shape as `menuItems`; **item `href` sanitized** |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `assetBasePath` | `string` | No | — | Base path for design system assets |
| `disableDynamicMenu` | `boolean` | No | `false` | Disable remote menu fetching (only applies to `type='ontario'`; `application` and `serviceOntario` always use static items) |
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
| 5 | Renders `applicationHeaderInfo.title` as a link when `href` is provided | `it("renders application title as a link with correct href")` |
| 6 | Renders `applicationHeaderInfo.title` as plain text when `href` is omitted | `it("renders application title as plain text when href is absent")` |
| 7 | Renders mobile menu button in the DOM | `it("renders the mobile menu button")` |
| 8 | Renders `menuItems` as navigation links | `it("renders menuItems as navigation links")` |
| 9 | Passes `disableDynamicMenu` prop through | `it("passes disableDynamicMenu prop through")` |
| 10 | Forwards `MenuItem.onClickHandler` so that per-item click callbacks fire | `it("forwards MenuItem.onClickHandler for subheader items")` |
| 11 | Forwards `MenuItem.onClickHandler` for items rendered in the overflow menu | `it("forwards MenuItem.onClickHandler for overflow menu items")` |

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
| 8 | Blocks `data:` URLs in `applicationHeaderInfo.href` | `it("sanitizes applicationHeaderInfo.href — blocks data: URLs")` |
| 9 | Blocks `data:` URLs in `languageToggleOptions` links | `it("sanitizes languageToggleOptions — blocks data: URLs")` |
| 10 | Blocks `data:` URLs in `menuItems` href values | `it("sanitizes menuItems href — blocks data: URLs")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customLanguageToggle` handler through | `it("passes customLanguageToggle handler through")` |
| 2 | Passes `customSignInToggle` handler through | `it("passes customSignInToggle handler through")` |
| 3 | Wrapper forwards the `menuButtonToggled` custom event emitted by the web component | `it("forwards menuButtonToggled event from the web component")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Mobile menu button starts with `aria-expanded="false"` | `it("mobile menu button starts with aria-expanded=false")` |
| 3 | Clicking mobile menu button sets `aria-expanded="true"` | `it("clicking mobile menu button sets aria-expanded=true")` |
| 4 | Closing the mobile nav resets `aria-expanded` back to `"false"` | `it("closing mobile nav resets aria-expanded to false")` |
| 5 | Application title link has a non-empty accessible name | `it("application title link has a non-empty accessible name")` |
| 6 | Language toggle link has an accessible name in both `en` and `fr` modes | `it("language toggle link has accessible name in en and fr modes")` |

## Spec Conformance

- **SEC-1**: `applicationHeaderInfo`, `languageToggleOptions`, `menuItems`, and `signInMenuItems` are all deeply traversed for URL-valued string properties before being forwarded to the upstream component. When these props are passed as JSON strings, the wrapper parses them, sanitizes the URLs, and re-serializes before forwarding — preserving the upstream component's JSON-string input contract.
- **WRAP-1**: Non-URL props are forwarded unchanged.
- **WRAP-2**: `MenuItem` items use the field name `title` (not `label`) to match the upstream `MenuItem` interface. The wrapper must not rename or transform this field.
- **WRAP-3**: `MenuItem.onClickHandler` is a per-item callback forwarded transparently to the underlying web component. The wrapper must not strip or wrap it.
- **WRAP-4**: `disableDynamicMenu` only affects the `ontario` header type. For `application` and `serviceOntario` types the component always uses the static `menuItems` prop regardless of this flag.
