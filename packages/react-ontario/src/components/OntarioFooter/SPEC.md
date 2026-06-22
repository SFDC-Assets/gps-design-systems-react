# OntarioFooter

## User Story

As a user at the bottom of an Ontario government page, I want to see a consistent footer with required legal links (accessibility, privacy, terms of use) and optional social media links, so that I can navigate to supporting information and trust the page's official status.

## Domain Subcomponents

- **OntarioFooterType** — `default` (single row of links), `twoColumn` (two-column expanded layout), or `threeColumn` (three-column expanded layout).
- **FooterLinks** — Required legal links: `accessibilityLink`, `privacyLink`, `contactLink`, `printerLink`. Each entry has an optional `text` field and a required `href` URL string sanitized via `sanitizeHref()`. Note: `termsOfUseLink` is not exercised by the upstream spec.
- **FooterSocialLinksProps** — Optional social media links: `facebook`, `twitter`, `instagram`, `youtube`. Each value is a URL string sanitized via `sanitizeHref()`. In `twoColumn` and `threeColumn` layouts, social links render inside the last column, not as a standalone section.
- **TwoColumnOptions / ThreeColumnOptions** — Rich column content for expanded footers; any link `href` values within columns are sanitized.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `type` | `'default' \| 'twoColumn' \| 'threeColumn'` | No | `'default'` | Footer layout style. `twoColumn` and `threeColumn` both render the expanded layout; `expanded` is **not** a valid value. |
| `footerLinks` | `FooterLinks \| string` | No | — | Legal links; **all `href` values sanitized**. Each entry shape: `{ text?: string; href: string }` |
| `socialLinks` | `FooterSocialLinksProps \| string` | No | — | Social media links; **all URL values sanitized** |
| `twoColumnOptions` | `TwoColumnOptions \| string` | No | — | Two-column expanded content; only used when `type="twoColumn"` |
| `threeColumnOptions` | `ThreeColumnOptions \| string` | No | — | Three-column expanded content; only used when `type="threeColumn"` |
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
| 6 | Renders with `type="twoColumn"` without crashing | `it("renders twoColumn type without crashing")` |
| 7 | Renders with `type="threeColumn"` without crashing | `it("renders threeColumn type without crashing")` |
| 8 | Renders `footerLinks` content when provided | `it("renders footerLinks content")` |
| 9 | Renders `socialLinks` content when provided | `it("renders socialLinks content")` |
| 10 | Renders `twoColumnOptions` content in twoColumn layout | `it("renders twoColumnOptions content in twoColumn layout")` |
| 11 | Renders `threeColumnOptions` content in threeColumn layout | `it("renders threeColumnOptions content in threeColumn layout")` |
| 12 | Does not render social links section when `socialLinks` is omitted | `it("omits social links section when socialLinks not provided")` |
| 13 | Renders French UI labels when `language="fr"` | `it("renders French labels when language is fr")` |
| 14 | Renders English UI labels when `language="en"` (default) | `it("renders English labels when language is en")` |
| 15 | Applies top-margin style when `topMargin=true` (default) | `it("applies top margin when topMargin is true")` |
| 16 | Does not apply top-margin style when `topMargin=false` | `it("does not apply top margin when topMargin is false")` |
| 17 | Social links render inside the last column in `twoColumn` layout | `it("social links render inside last column in twoColumn layout")` |
| 18 | Social links render inside the last column in `threeColumn` layout | `it("social links render inside last column in threeColumn layout")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults `type` to `"default"` when prop is omitted | `it("defaults type to default when omitted")` |
| 2 | Defaults `language` to `"en"` when prop is omitted | `it("defaults language to en when omitted")` |
| 3 | Defaults `topMargin` to `true` when prop is omitted | `it("defaults topMargin to true when omitted")` |
| 4 | Accepts `twoColumnOptions` as a JSON string | `it("accepts twoColumnOptions as JSON string")` |
| 5 | Accepts `threeColumnOptions` as a JSON string | `it("accepts threeColumnOptions as JSON string")` |
| 6 | Forwards `type="twoColumn"` unchanged (not rewritten to `"expanded"`) | `it("forwards twoColumn type value unchanged")` |
| 7 | Forwards `type="threeColumn"` unchanged (not rewritten to `"expanded"`) | `it("forwards threeColumn type value unchanged")` |
| 8 | Accepts `footerLinks` entries with an optional `text` field alongside `href` | `it("accepts footerLinks entry with text and href")` |
| 9 | Accepts `footerLinks` entries with `href` only (no `text`) | `it("accepts footerLinks entry with href only")` |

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
| 2 | No axe violations in twoColumn expanded state | `it("has no axe violations in twoColumn layout")` |
| 3 | No axe violations in threeColumn expanded state | `it("has no axe violations in threeColumn layout")` |
| 4 | No axe violations when social links are present | `it("has no axe violations with social links")` |
| 5 | Each rendered footer link has a non-empty `href` attribute | `it("footer links have non-empty href attributes")` |
| 6 | Each rendered footer link `href` is a valid absolute URL (starts with `https://`) after sanitization | `it("footer links have valid https href after sanitization")` |
| 7 | Social media links have descriptive accessible labels (aria-label or visible text) | `it("social media links have accessible labels")` |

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
| 2 | `type="twoColumn"` with `twoColumnOptions` provided | `it("axe: no violations in twoColumn layout")` |
| 3 | `type="threeColumn"` with `threeColumnOptions` provided | `it("axe: no violations in threeColumn layout")` |
| 4 | `socialLinks` provided (facebook, twitter, instagram, youtube all set) | `it("axe: no violations with social links present")` |
| 5 | `type="twoColumn"` with social links in last column | `it("axe: no violations in twoColumn with social links in last column")` |
| 6 | `type="threeColumn"` with social links in last column | `it("axe: no violations in threeColumn with social links in last column")` |
| 7 | `language="fr"` (French labels) | `it("axe: no violations when language is fr")` |
| 8 | `topMargin=false` | `it("axe: no violations when topMargin is false")` |
| 9 | `footerLinks` provided with all four legal link entries | `it("axe: no violations with all footerLinks provided")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **SEC-1**: All URL-valued properties within `footerLinks`, `socialLinks`, `twoColumnOptions`, and `threeColumnOptions` are sanitized before forwarding. When props are passed as JSON strings, the wrapper parses, sanitizes, and re-serializes — preserving the upstream component's JSON-string input contract.
- **WRAP-1**: Non-URL props (`type`, `language`, `topMargin`, `assetBasePath`) are forwarded unchanged.
- **TYPE-1**: The `type` prop accepts `"default"`, `"twoColumn"`, and `"threeColumn"`. The string `"expanded"` is the upstream component's internal CSS class name and is **not** a valid `type` value — the wrapper must not map or coerce `"twoColumn"`/`"threeColumn"` to `"expanded"`.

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
| Programmatic focus via `queueMicrotask` | LWS · Focus | false | N/A — not an overlay component | — |
| Proxy `activeElement` safe | LWS · Focus | false | N/A | — |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | false | N/A — no complex blur handling | — |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | false | N/A — not a form input | — |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | false | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | false | N/A — not a form input | — |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
