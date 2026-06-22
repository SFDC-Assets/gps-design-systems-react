# OntarioLoadingIndicator

## User Story

As a user waiting for an asynchronous operation to complete in an Ontario government application, I want to see a clear loading indicator so that I know the system is working and have not been left in an ambiguous state.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `isLoading` | `boolean` | No | `true` | Whether the indicator is visible; upstream renders visibly when omitted |
| `type` | `'page' \| 'inline'` | No | `'page'` | Full-page overlay vs. inline spinner; upstream renders overlay when omitted |
| `message` | `string` | No | `'Loading'` | Accessible loading message; upstream renders literal "Loading" text when omitted |
| `fullScreenOverlay` | `boolean` | No | `false` | Render as full-screen overlay (page type only) |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `isLoading` through | `it("passes isLoading prop through")` |
| 3 | Passes `type` through | `it("passes type prop through")` |
| 4 | Passes `message` through | `it("passes message prop through")` |
| 5 | Passes `language` through | `it("passes language prop through")` |
| 6 | Renders nothing (or is hidden) when `isLoading=false` | `it("renders nothing when isLoading is false")` |
| 7 | Renders the indicator when `isLoading=true` | `it("renders the indicator when isLoading is true")` |
| 8 | Renders the `message` text in the DOM when provided | `it("renders message text content when message prop is provided")` |
| 9 | Does not render a message element when `message` is omitted | `it("does not render message element when message prop is omitted")` |
| 10 | Unmounting while `isLoading=true` does not throw | `it("unmounting while loading does not throw")` |
| 11 | Unmounting while `isLoading=false` does not throw | `it("unmounting while not loading does not throw")` |
| 12 | Renders without crashing when no props are provided (all props are optional at runtime) | `it("renders without crashing when no props are passed")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `language` defaults to `'en'` when omitted | `it("language defaults to en when not provided")` |
| 2 | `fullScreenOverlay` defaults to `false` when omitted | `it("fullScreenOverlay defaults to false when not provided")` |
| 3 | `fullScreenOverlay=true` is ignored (or handled gracefully) when `type='inline'` | `it("fullScreenOverlay has no effect on inline type")` |
| 4 | `isLoading` defaults to `true` (visible) when omitted — upstream renders the overlay with no props | `it("isLoading defaults to true when not provided")` |
| 5 | `message` defaults to the literal string `'Loading'` when omitted | `it("message defaults to Loading text when not provided")` |
| 6 | `type` defaults to page-overlay behaviour when omitted | `it("type defaults to page overlay when not provided")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations when visible (`isLoading=true`) | `it("has no axe violations when loading")` |
| 2 | No axe violations when hidden (`isLoading=false`) | `it("has no axe violations when not loading")` |
| 3 | Live region uses `aria-live="assertive"` (not polite) so AT announces loading state immediately | `it("has aria-live assertive on the overlay container")` |
| 4 | `aria-busy="true"` is set on the overlay container when `isLoading=true` | `it("sets aria-busy true on the container when loading")` |
| 5 | `aria-busy` is absent or `false` when `isLoading=false` | `it("aria-busy is false or absent when not loading")` |
| 6 | `aria-label` or `aria-labelledby` is present on the live region | `it("live region has an accessible label")` |
| 7 | Page-type overlay does not steal focus from the trigger element | `it("page overlay does not move focus away from the previously focused element")` |
| 8 | Focus is restored to the previously focused element when `isLoading` transitions from `true` to `false` (page overlay) | `it("restores focus to trigger element when loading completes for page type")` |
| 9 | The overlay container carries both `role="alert"` and `aria-live="assertive"` simultaneously, as the upstream component sets both | `it("overlay has role alert and aria-live assertive together")` |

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
| 3 | When the overlay closes (`isLoading` transitions to `false`), focus is restored to the trigger element passed explicitly via prop or ref — not retrieved from `document.activeElement` at close time | `it("restores focus to the explicit trigger element on close")` |

### Portal Prohibition

LWS strictly monitors DOM mutations on `document.body` outside the component's assigned Locker root. `ReactDOM.createPortal(..., document.body)` is therefore **prohibited** for this component. The full-screen overlay must be rendered inline in the component tree using CSS `position: fixed` rather than as a portal.

| # | Constraint | Test(s) | Tier |
|---|---|---|---|
| 1 | The overlay is rendered inline in the component tree — no `ReactDOM.createPortal` call exists in the component source | `it("renders full-screen overlay without a createPortal call (static analysis)")` | Unit |
| 2 | With `type='page'` and `fullScreenOverlay=true`, the component mounts without triggering LWS `document.body` mutation errors in the Salesforce sandbox | `it("renders full-screen overlay without throwing LWS document.body mutation errors")` | **E2E (Playwright)** |

### Z-Index Contract

Salesforce Experience Cloud injects global platform elements (App Launcher, User Profile dropdown) with z-index values of 9000–9999. A page-level loading overlay must render above these elements.

| # | Constraint | Test(s) | Tier |
|---|---|---|---|
| 1 | The overlay container element applies the designated maximum z-index design token (e.g. `var(--ods-z-index-overlay-max)` or a documented numeric constant greater than 9999) | `it("applies the designated maximum z-index token to the overlay container")` | Unit |
| 2 | The overlay container is confirmed to visually stack above platform-injected headers in the Salesforce environment | `it("overlay stacks above Salesforce platform header elements")` | **E2E (Playwright)** |

### Focus Trapping

When `type='page'` and `fullScreenOverlay=true`, Tab/Shift+Tab keyboard navigation must not reach elements behind the overlay. LWS re-targets events across namespace boundaries, so a transparent blocking `<div>` alone is not sufficient — an explicit focus trap or `aria-hidden` on the background is required.

| # | Constraint | Test(s) | Tier |
|---|---|---|---|
| 1 | When `fullScreenOverlay=true`, Tab keypress does not move focus to an element behind the overlay | `it("traps focus or prevents keyboard navigation to background elements when fullScreenOverlay is true")` | Unit |
| 2 | Background content has `aria-hidden="true"` applied while `fullScreenOverlay=true` and `isLoading=true` | `it("sets aria-hidden on background content when fullScreenOverlay is active")` | Unit |
| 3 | Tab navigation is confirmed to be blocked behind the full-screen overlay in the Salesforce LWS sandbox | `it("keyboard Tab does not reach background elements through LWS event proxy")` | **E2E (Playwright)** |

## i18n Context Contract

In a Salesforce UIBundle architecture the active locale is typically provided by `AppConfigProvider` (or an equivalent global context), not passed per-component. The `message` and `language` props must follow the **prop-override pattern**: read the translated default from the global i18n context, but allow an explicit prop value to take precedence.

| # | Constraint | Test(s) | Tier |
|---|---|---|---|
| 1 | When `message` is omitted, the component reads the translated loading string from the global i18n context (e.g. via `useOntario()` or `react-i18next`) | `it("reads default translated message from global i18n context when message prop is omitted")` | Unit |
| 2 | When `message` is explicitly provided, it overrides whatever the global i18n context would supply | `it("overrides global i18n context message when explicit message prop is provided")` | Unit |
| 3 | When `language` is omitted, the active language is read from the global context rather than defaulting to the hardcoded string `'en'` | `it("reads language from global context when language prop is omitted")` | Unit |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (no optional props set) | `it("axe: no violations in default state")` |
| 2 | `isLoading=true` (explicitly set) | `it("axe: no violations when isLoading is true")` |
| 3 | `isLoading=false` (hidden state) | `it("axe: no violations when isLoading is false")` |
| 4 | `type='page'` (full-page overlay) | `it("axe: no violations with type page")` |
| 5 | `type='inline'` (inline spinner) | `it("axe: no violations with type inline")` |
| 6 | `fullScreenOverlay=true` with `type='page'` | `it("axe: no violations with fullScreenOverlay true and page type")` |
| 7 | Custom `message` string provided | `it("axe: no violations with custom message")` |
| 8 | `language='fr'` | `it("axe: no violations with language fr")` |
| 9 | `language='en'` (explicit) | `it("axe: no violations with language en")` |
| 10 | `type='inline'` with `isLoading=true` | `it("axe: no violations with inline type while loading")` |
| 11 | `type='inline'` with `isLoading=false` | `it("axe: no violations with inline type while not loading")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
- **PORTAL-PROHIBITED**: `ReactDOM.createPortal(..., document.body)` must not be used. LWS blocks cross-root `document.body` mutations. The full-screen overlay must use `position: fixed` rendered inline in the component tree.
- **Z-INDEX-TOKEN**: The overlay container must apply a named design token for z-index (e.g. `var(--ods-z-index-overlay-max)`) set to a value exceeding Salesforce platform elements (>9999). Hard-coding a z-index integer is forbidden — it will break when platform values change.
- **FOCUS-TRAP**: When `fullScreenOverlay=true` and `isLoading=true`, Tab/Shift+Tab navigation must be intercepted at the wrapper boundary and background content must carry `aria-hidden="true"`. A transparent blocking `<div>` alone is insufficient under LWS event re-targeting.
- **I18N-CONTEXT**: `message` and `language` follow the prop-override pattern — global i18n context supplies the default, explicit props override it. The component must never hardcode the string `'Loading'` or the language code `'en'` as a fallback in the wrapper layer; those defaults must come from the context.
- **E2E-REQUIRED**: Portal prohibition, z-index stacking, and Tab focus-trap correctness cannot be verified in jsdom. These three constraints are flagged as E2E (Playwright) in the Testing Matrix.

## Testing Matrix

| Constraint | Category | Applicable | Test Required | Execution Tier |
|---|---|---|---|---|
| No function/object in `useEffect` deps | LWS | Yes | `it("re-render with new callback function reference does not cause extra renders")` | Unit |
| Programmatic focus via `queueMicrotask` | LWS · Focus | Yes | `it("programmatic focus uses queueMicrotask not setTimeout")` | Unit |
| Proxy `activeElement` safe | LWS · Focus | Yes | `it("handles proxy or disconnected activeElement without crashing")` | Unit |
| No `createPortal` to `document.body` | LWS · Portal | Yes | `it("renders full-screen overlay without a createPortal call (static analysis)")` | Unit |
| Overlay mounts without LWS body-mutation errors | LWS · Portal | Yes | `it("renders full-screen overlay without throwing LWS document.body mutation errors")` | **E2E** |
| Max z-index token applied | LWS · Z-Index | Yes | `it("applies the designated maximum z-index token to the overlay container")` | Unit |
| Overlay stacks above Salesforce platform UI | LWS · Z-Index | Yes | `it("overlay stacks above Salesforce platform header elements")` | **E2E** |
| Focus trap active on full-screen overlay | LWS · Focus Trap | Yes | `it("traps focus or prevents keyboard navigation to background elements when fullScreenOverlay is true")` | Unit |
| `aria-hidden` on background when overlay active | LWS · Focus Trap | Yes | `it("sets aria-hidden on background content when fullScreenOverlay is active")` | Unit |
| Tab blocked through LWS event proxy | LWS · Focus Trap | Yes | `it("keyboard Tab does not reach background elements through LWS event proxy")` | **E2E** |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | N/A | N/A — no complex blur handling | — |
| i18n context: default message from context | i18n | Yes | `it("reads default translated message from global i18n context when message prop is omitted")` | Unit |
| i18n context: prop overrides context | i18n | Yes | `it("overrides global i18n context message when explicit message prop is provided")` | Unit |
| i18n context: language from context | i18n | Yes | `it("reads language from global context when language prop is omitted")` | Unit |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | N/A | N/A — not a form input | — |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit |
| Lazy DOMPurify init | Platform · Security | N/A | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | N/A | N/A — not a form input | — |
