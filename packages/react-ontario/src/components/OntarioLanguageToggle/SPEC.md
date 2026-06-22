# OntarioLanguageToggle

## User Story

As a user visiting an Ontario government page, I want to switch the interface language between English and French via a clearly labelled toggle link, so that I can access content in my preferred official language.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `url` | `string` | No | `'#'` | URL for the alternate language version; **sanitized via `sanitizeHref()`**; defaults to `#` when omitted |
| `language` | `'en' \| 'fr'` | No | `'en'` | Current active language; determines the toggle label and aria-label text; defaults to `'en'` when omitted |
| `size` | `'default' \| 'small'` | No | `'default'` | Controls the toggle rendering variant; `'default'` renders `<abbr>` + `<span>` structure; `'small'` renders a single `<span>` |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `language` through | `it("passes language prop through")` |
| 3 | When `language='en'`, toggle anchor label text is "Français" | `it("shows Français label when language is en")` |
| 4 | When `language='fr'`, toggle anchor label text is "English" | `it("shows English label when language is fr")` |
| 5 | Anchor `href` equals the sanitized `url` value | `it("anchor href equals sanitized url")` |
| 6 | When `url` is omitted, anchor `href` falls back to `#` | `it("anchor href falls back to # when url is omitted")` |
| 7 | `size='default'` (default) renders `<abbr>` and `<span>` structure inside the anchor | `it("renders abbr and span structure for default size")` |
| 8 | `size='small'` renders a single `<span>` inside the anchor | `it("renders single span for small size")` |
| 9 | When no `size` prop is provided, the `size` prop value resolves to `'default'` | `it("size prop defaults to default when omitted")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `url` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes url — blocks javascript:")` |
| 2 | Sanitizes `url` — blocks `data:` | `it("sanitizes url — blocks data:")` |
| 3 | Allows `https:` URL unchanged | `it("allows https url unchanged")` |
| 4 | Allows relative URL unchanged | `it("allows relative url unchanged")` |
| 5 | Blocked `javascript:` URL causes anchor `href` to be `#` | `it("blocked javascript: url sets href to #")` |
| 6 | Blocked `data:` URL causes anchor `href` to be `#` | `it("blocked data: url sets href to #")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | `customLanguageToggle` callback is called when the toggle link is clicked | `it("calls customLanguageToggle when clicked")` |
| 2 | Does not throw when `customLanguageToggle` is not provided and the link is clicked | `it("does not throw when customLanguageToggle is omitted")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Anchor has `lang` attribute set to the opposite language code | `it("anchor has lang attribute for opposite language")` |
| 3 | Anchor has `hreflang` attribute set to the opposite language code | `it("anchor has hreflang attribute for opposite language")` |
| 4 | Anchor has an `aria-label` describing the target language action | `it("anchor has aria-label")` |
| 5 | When `language='en'`, `aria-label` is the French-language instruction ("Cliquez pour changer la langue en français") | `it("aria-label is French instruction when language is en")` |
| 6 | When `language='fr'`, `aria-label` is the English-language instruction ("Click to switch the language to English") | `it("aria-label is English instruction when language is fr")` |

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
| 2 | `language='en'` (explicit) | `it("axe: no violations with language=en")` |
| 3 | `language='fr'` | `it("axe: no violations with language=fr")` |
| 4 | `size='default'` (explicit) | `it("axe: no violations with size=default")` |
| 5 | `size='small'` | `it("axe: no violations with size=small")` |
| 6 | `url` omitted (href falls back to `#`) | `it("axe: no violations when url is omitted")` |
| 7 | `url` set to a valid `https:` URL | `it("axe: no violations with https url")` |
| 8 | `customLanguageToggle` callback provided | `it("axe: no violations with customLanguageToggle provided")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **SEC-2**: `url` is a navigation href and must be sanitized via `sanitizeHref()` before forwarding to the upstream component.
- **WRAP-1**: `language` forwarded unchanged.
- **WRAP-2**: `size` forwarded unchanged; defaults to `'default'` when omitted.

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
