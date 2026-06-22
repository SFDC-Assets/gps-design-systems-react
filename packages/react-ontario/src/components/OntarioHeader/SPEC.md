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

## LWS Contract

### Effect Dependencies

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Re-rendering the component with a newly allocated function reference for any callback prop does not trigger a second render or an infinite render loop | `it("re-render with new callback function reference does not cause extra renders")` |
| 2 | No callback or object prop appears in a `useEffect` dependency array (primitive and ref values only) | `it("useEffect deps contain no function or object references")` |

### Focus Management

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Any programmatic focus call uses `queueMicrotask` rather than `setTimeout`, so focus shifts happen in the same JavaScript turn | `it("programmatic focus uses queueMicrotask not setTimeout")` |
| 2 | Mocking `document.activeElement` to return a disconnected or LWS proxy node does not cause the component to crash or throw | `it("handles proxy or disconnected activeElement without crashing")` |
| 3 | When the overlay/panel closes, focus is restored to the trigger element that was passed in, not retrieved from `document.activeElement` | `it("restores focus to the explicit trigger element on close")` |

### Portal Prohibition

LWS strictly monitors DOM mutations on `document.body` outside the component's assigned Locker root. `ReactDOM.createPortal(..., document.body)` is **prohibited** for floating panels in this component. Any floating layer (dropdown, nav drawer, submenu) must be rendered inline in the component tree using `position: fixed` or `position: absolute` CSS, not as a portal.

| # | Constraint | Test(s) | Execution Tier |
|---|---|---|---|
| 1 | The component source contains no `ReactDOM.createPortal` call targeting `document.body` | `it("renders floating panel without a createPortal call (static analysis)")` | Unit (static analysis) |
| 2 | With the floating panel open, the component mounts without triggering LWS `document.body` mutation errors in the Salesforce sandbox | `it("renders floating panel without throwing LWS document.body mutation errors")` | **E2E (Playwright)** |

### Z-Index Contract

Salesforce Experience Cloud injects global platform elements (App Launcher, User Profile dropdown) with z-index values of 9000–9999. Floating panels in this component must render above these elements using a named design token.

| # | Constraint | Test(s) | Execution Tier |
|---|---|---|---|
| 1 | The floating panel container applies the designated z-index design token (e.g. `var(--ods-z-index-overlay)` or a documented constant > 9999) | `it("applies the designated z-index token to the floating panel container")` | Unit |
| 2 | The floating panel is confirmed to stack above Salesforce platform-injected header elements in the sandbox | `it("floating panel stacks above Salesforce platform header elements")` | **E2E (Playwright)** |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (no optional props set) | `it("axe: no violations in default state")` |
| 2 | `type='ontario'` | `it("axe: no violations with type=ontario")` |
| 3 | `type='application'` | `it("axe: no violations with type=application")` |
| 4 | `type='serviceOntario'` | `it("axe: no violations with type=serviceOntario")` |
| 5 | `applicationHeaderInfo` with `href` set (title renders as a link) | `it("axe: no violations when applicationHeaderInfo has href")` |
| 6 | `applicationHeaderInfo` without `href` (title renders as plain text) | `it("axe: no violations when applicationHeaderInfo has no href")` |
| 7 | `menuItems` populated with multiple nav items | `it("axe: no violations with menuItems populated")` |
| 8 | `menuItems` containing a disabled item | `it("axe: no violations with a disabled menuItem")` |
| 9 | `menuItems` containing an item with `linkIsActive=true` | `it("axe: no violations with an active menuItem")` |
| 10 | `signInMenuItems` populated | `it("axe: no violations with signInMenuItems populated")` |
| 11 | `languageToggleOptions` set (en/fr toggle rendered) | `it("axe: no violations with languageToggleOptions set")` |
| 12 | `language='fr'` | `it("axe: no violations with language=fr")` |
| 13 | Mobile menu open state (`aria-expanded=true`) | `it("axe: no violations when mobile menu is open")` |
| 14 | `disableDynamicMenu=true` with `type='ontario'` | `it("axe: no violations with disableDynamicMenu=true")` |
| 15 | `customLanguageToggle` handler provided | `it("axe: no violations with customLanguageToggle handler")` |
| 16 | `customSignInToggle` handler provided | `it("axe: no violations with customSignInToggle handler")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **SEC-1**: `applicationHeaderInfo`, `languageToggleOptions`, `menuItems`, and `signInMenuItems` are all deeply traversed for URL-valued string properties before being forwarded to the upstream component. When these props are passed as JSON strings, the wrapper parses them, sanitizes the URLs, and re-serializes before forwarding — preserving the upstream component's JSON-string input contract.
- **WRAP-1**: Non-URL props are forwarded unchanged.
- **WRAP-2**: `MenuItem` items use the field name `title` (not `label`) to match the upstream `MenuItem` interface. The wrapper must not rename or transform this field.
- **WRAP-3**: `MenuItem.onClickHandler` is a per-item callback forwarded transparently to the underlying web component. The wrapper must not strip or wrap it.
- **WRAP-4**: `disableDynamicMenu` only affects the `ontario` header type. For `application` and `serviceOntario` types the component always uses the static `menuItems` prop regardless of this flag.

## i18n Context Contract

In a Salesforce UIBundle architecture the active locale is provided by `OntarioProvider` (or an equivalent global context such as `AppConfigProvider`), not passed per-component. The `language` prop must follow the **prop-override pattern**: read the active language from the global `OntarioContext` first, and allow an explicit `language` prop to override it.

| # | Constraint | Test(s) | Execution Tier |
|---|---|---|---|
| 1 | When `language` is omitted, the component reads the active language from `OntarioContext` (provided by `OntarioProvider`) | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| 2 | When `language` is explicitly provided, it overrides the value supplied by `OntarioContext` | `it("explicit language prop overrides OntarioContext value")` | Unit |
| 3 | Two components rendered inside the same `OntarioProvider` with no `language` prop both reflect the same context language | `it("both components reflect context language when no language prop is set")` | Unit |

## Testing Matrix

| Constraint | Category | Applicable | Test Required | Execution Tier |
|---|---|---|---|---|
| No function/object in `useEffect` deps | LWS | Yes | `it("re-render with new callback function reference does not cause extra renders")` | Unit |
| Programmatic focus via `queueMicrotask` | LWS · Focus | Yes | `it("programmatic focus uses queueMicrotask not setTimeout")` | Unit |
| Proxy `activeElement` safe | LWS · Focus | Yes | `it("handles proxy or disconnected activeElement without crashing")` | Unit |
| Focus restored to explicit trigger on close | LWS · Focus | Yes | `it("restores focus to the explicit trigger element on close")` | Unit |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | No | N/A — no complex blur handling | — |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | No | N/A — not a form input | — |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | No | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | No | N/A — not a form input | — |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
| No createPortal to document.body | LWS · Portal | Yes | `it("renders floating panel without a createPortal call (static analysis)")` | Unit (static analysis) |
| Floating panel mounts without LWS body-mutation errors | LWS · Portal | Yes | `it("renders floating panel without throwing LWS document.body mutation errors")` | **E2E (Playwright)** |
| Z-index token applied to floating panel | LWS · Z-Index | Yes | `it("applies the designated z-index token to the floating panel container")` | Unit |
| Floating panel stacks above Salesforce platform UI | LWS · Z-Index | Yes | `it("floating panel stacks above Salesforce platform header elements")` | **E2E (Playwright)** |
