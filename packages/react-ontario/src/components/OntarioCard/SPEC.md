# OntarioCard

## User Story

As a user browsing an Ontario government service or content listing, I want to see information presented in clearly structured cards with an optional image, heading, description, and action link, so that I can scan and navigate to relevant content efficiently.

## Domain Subcomponents

- **LayoutDirection** — `'vertical'` (image above) or `'horizontal'` (image beside content).
- **HorizontalImagePositionType** — For horizontal cards: `'left'` or `'right'`.
- **HorizontalImageSizeType** — For horizontal cards: `'one-fourth'` or `'one-third'`.
- **HeaderColour** — Optional background colour for the card's header region.
- **HeadingLevel** — HTML heading level (`h2`–`h6`) for the card title. `h1` is not a valid value.
- **URL props** — `cardLink` and `image` are both URL strings sanitized via `sanitizeHref()`.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `label` | `string` | **Yes** | — | Card title text; upstream emits a console warning when absent or empty |
| `headingLevel` | `'h2' \| 'h3' \| 'h4' \| 'h5' \| 'h6'` | **Yes** | `'h2'` | Heading element level; `h1` is not supported; invalid values fall back to `'h2'` |
| `description` | `string` | No | — | Card body text |
| `cardLink` | `string` | No | — | Card action URL; **sanitized via `sanitizeHref()`**; when absent the upstream renders `href="#"` |
| `image` | `string` | No | — | Image URL; **sanitized via `sanitizeHref()`** |
| `imageAltText` | `string` | No | `''` | Image alt text; defaults to `''` (empty string, not `undefined`) so the `alt` attribute always appears in markup for decorative images |
| `layoutDirection` | `'vertical' \| 'horizontal'` | No | `'vertical'` | Card orientation; invalid values silently fall back to `'vertical'` |
| `horizontalImagePositionType` | `'left' \| 'right'` | No | `'left'` | Image position (horizontal only) |
| `horizontalImageSizeType` | `'one-fourth' \| 'one-third'` | No | `'one-third'` | Image proportion (horizontal only); valid values are `'one-fourth'` and `'one-third'` only |
| `headerColour` | `HeaderColour` | No | `undefined` | Header region background colour; invalid values silently fall back to `undefined` |
| `ariaLabelText` | `string` | No | — | Accessible label; applied as `aria-label` on **both** the image anchor and the heading anchor inside the card |

### HeaderColour enum values

`'dark-accent'`, `'light-accent'`, `'light-gold'`, `'light-yellow'`, `'light-taupe'`, `'light-green'`, `'light-lime'`, `'light-teal'`, `'light-sky'`, `'light-blue'`, `'light-purple'`, `'light-orange'`, `'light-red'`, `'light-magenta'`, `'gold'`, `'yellow'`, `'taupe'`, `'green'`, `'lime'`, `'teal'`, `'sky'`, `'blue'`, `'purple'`, `'orange'`, `'red'`, `'magenta'`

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
| 6 | Invalid `layoutDirection` value is not forwarded (upstream falls back to `'vertical'`); wrapper passes the raw prop value through and does not mask upstream validation | `it("forwards invalid layoutDirection value without masking")` |
| 7 | Invalid `headingLevel` value is not forwarded as a valid heading level; upstream falls back to `'h2'` | `it("forwards invalid headingLevel value without masking")` |
| 8 | Invalid `headerColour` value falls back to `undefined` in the upstream; wrapper forwards the raw value without masking | `it("forwards invalid headerColour value without masking")` |
| 9 | `horizontalImageSizeType` accepts `'one-fourth'` as a valid value (not `'one-half'` or `'two-thirds'`) | `it("accepts one-fourth as horizontalImageSizeType")` |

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
| 3 | `ariaLabelText` is forwarded to the web component, which applies it as `aria-label` on both the image anchor and the heading anchor | `it("forwards ariaLabelText to the web component")` |
| 4 | `imageAltText` defaults to `''` (empty string) so the `alt` attribute is always present in markup for decorative images, not `undefined` | `it("imageAltText empty string ensures alt attribute is present")` |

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
| 1 | Default (required props only: `label` and `headingLevel`) | `it("axe: no violations in default state")` |
| 2 | With `description` set | `it("axe: no violations with description")` |
| 3 | With `cardLink` set (label rendered as anchor) | `it("axe: no violations with cardLink")` |
| 4 | Without `cardLink` (label rendered as plain text) | `it("axe: no violations without cardLink")` |
| 5 | With `image` and `imageAltText` set | `it("axe: no violations with image and imageAltText")` |
| 6 | With `image` and empty `imageAltText` (decorative image) | `it("axe: no violations with decorative image (empty imageAltText)")` |
| 7 | `layoutDirection` = `'horizontal'` | `it("axe: no violations in horizontal layout")` |
| 8 | `layoutDirection` = `'horizontal'` with `horizontalImagePositionType` = `'right'` | `it("axe: no violations with horizontal image on the right")` |
| 9 | `layoutDirection` = `'horizontal'` with `horizontalImageSizeType` = `'one-fourth'` | `it("axe: no violations with one-fourth horizontal image size")` |
| 10 | `layoutDirection` = `'horizontal'` with `horizontalImageSizeType` = `'one-third'` | `it("axe: no violations with one-third horizontal image size")` |
| 11 | `headingLevel` = `'h3'` | `it("axe: no violations with headingLevel h3")` |
| 12 | `headingLevel` = `'h4'` | `it("axe: no violations with headingLevel h4")` |
| 13 | `headingLevel` = `'h5'` | `it("axe: no violations with headingLevel h5")` |
| 14 | `headingLevel` = `'h6'` | `it("axe: no violations with headingLevel h6")` |
| 15 | `headerColour` set to a dark variant (e.g. `'dark-accent'`) | `it("axe: no violations with dark-accent headerColour")` |
| 16 | `headerColour` set to a light variant (e.g. `'light-blue'`) | `it("axe: no violations with light-blue headerColour")` |
| 17 | `ariaLabelText` set | `it("axe: no violations with ariaLabelText")` |
| 18 | All optional props set simultaneously (full configuration) | `it("axe: no violations with all optional props set")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **SEC-1**: Both `cardLink` and `image` are URL props. `sanitizeHref()` is applied to each before forwarding. `image` is a resource URL, not an anchor href, but `data:` image URIs are a known phishing/exfiltration vector and should be blocked by the same allowlist.
- **WRAP-1**: All non-URL props forwarded unchanged.
- **ENUM-1**: `horizontalImageSizeType` valid values are `'one-fourth'` and `'one-third'` only. The values `'one-half'` and `'two-thirds'` do not exist in the upstream type definition and must not appear in wrapper TypeScript types.
- **ENUM-2**: `headingLevel` supports `h2`–`h6` only. `h1` is not in the upstream `headingLevelDefinitions` array and must not be offered as a valid prop value in the wrapper type.
- **A11Y-1**: `ariaLabelText` is applied by the upstream component to two anchor elements (image link and heading link). The wrapper forwards this prop without modification; it does not control where the attribute is applied.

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
