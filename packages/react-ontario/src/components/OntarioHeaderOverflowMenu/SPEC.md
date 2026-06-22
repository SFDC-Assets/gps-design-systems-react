# OntarioHeaderOverflowMenu

## User Story

As a user on a narrow viewport in an Ontario government application, I want to access navigation items that do not fit in the header's primary tab row via an overflow menu, so that no navigation option is hidden or inaccessible.

## Domain Subcomponents

- **MenuItem** — Each overflow entry: `title` (visible label), `href` (navigation URL, **sanitized via `sanitizeHref()`**), `linkIsActive` (highlights the current item), optional `onClickHandler` (per-item click callback forwarded unchanged), and optional `children` array with the same structure.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `menuItems` | `MenuItem[] \| string` | **Yes** | — | Navigation item definitions or JSON string |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

### MenuItem shape

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `title` | `string` | **Yes** | Visible label text |
| `href` | `string` | **Yes** | Navigation URL; sanitized via `sanitizeHref()` |
| `linkIsActive` | `boolean` | **Yes** | Highlights the current item; drives `aria-current="page"` |
| `onClickHandler` | `(event: Event) => void` | No | Per-item click callback; forwarded unchanged to the upstream component |
| `children` | `MenuItem[]` | No | Nested submenu items; `href` values sanitized recursively |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `menuItems` | `it("renders without crashing")` |
| 2 | Passes `language` through | `it("passes language prop through")` |
| 3 | Accepts `menuItems` as a JSON string | `it("accepts menuItems as JSON string")` |
| 4 | Renders all top-level menu item labels | `it("renders all top-level menu item labels")` |
| 5 | Marks active item with `aria-current="page"` when `linkIsActive` is true | `it("marks active item with aria-current=page")` |
| 6 | Renders nested child items when parent submenu is open | `it("renders nested child items when submenu is open")` |
| 7 | Defaults `language` to `'en'` when prop is omitted | `it("defaults language to en when prop is omitted")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Forwards `menuItems[*].onClickHandler` to the upstream component unchanged; handler is invoked when the item is clicked | `it("forwards onClickHandler and invokes it on item click")` |
| 2 | `onClickHandler` absence does not cause errors — item renders and is clickable without a handler | `it("renders menu item without onClickHandler without error")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes all `menuItems[*].href` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes all menuItem hrefs")` |
| 2 | Sanitizes nested child `menuItems[*].children[*].href` | `it("sanitizes nested child hrefs")` |
| 3 | Allows `https:` hrefs unchanged | `it("allows https hrefs unchanged")` |
| 4 | Sanitizes when `menuItems` is provided as a JSON string | `it("sanitizes hrefs in JSON string input")` |
| 5 | Falls back to `'#'` (not `javascript:`) for blocked hrefs | `it("falls back to # for blocked javascript: hrefs")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Clicking the toggle button opens the overflow menu and sets `aria-expanded="true"` | `it("clicking toggle button opens menu and sets aria-expanded true")` |
| 2 | Clicking the toggle button a second time closes the menu and sets `aria-expanded="false"` | `it("clicking toggle button second time closes menu")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Toggle button exposes `aria-expanded` reflecting open/closed state | `it("toggle button has aria-expanded attribute")` |
| 3 | Close button is present in the open menu and has an accessible `aria-label` | `it("close button has aria-label when menu is open")` |
| 4 | Pressing Escape while menu is open closes it and sets `aria-expanded="false"` | `it("pressing Escape closes the open menu")` |
| 5 | Closed submenu does NOT use the HTML `hidden` attribute (uses CSS class instead so it stays in the AX tree) | `it("closed submenu does not use HTML hidden attribute")` |
| 6 | Tab key from the last focusable element wraps focus to the first when the menu is open (focus trap) | `it("Tab from last focusable element wraps to first when menu is open")` |
| 7 | Shift+Tab from the first focusable element wraps focus to the last when the menu is open | `it("Shift+Tab from first focusable element wraps to last when menu is open")` |
| 8 | Focus trap is NOT active when the menu is closed — Tab key is not intercepted | `it("focus trap is not active when menu is closed")` |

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

### Focus Trapping

When the floating menu or panel is open, Tab/Shift+Tab keyboard navigation must not escape to elements outside it. LWS re-targets events across namespace boundaries, so a visually blocking overlay alone is insufficient — an explicit focus trap is required.

| # | Constraint | Test(s) | Execution Tier |
|---|---|---|---|
| 1 | When the menu or panel is open, Tab keypress does not move focus to an element outside the panel | `it("Tab does not escape the open panel to background content")` | Unit |
| 2 | When the menu or panel is open, Shift+Tab at the first focusable element wraps to the last, not to background content | `it("Shift+Tab wraps within the panel when at the first focusable element")` | Unit |
| 3 | Tab navigation is confirmed to be trapped within the panel in the Salesforce LWS event sandbox | `it("keyboard Tab stays within the open panel through LWS event proxy")` | **E2E (Playwright)** |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default — `menuItems` with multiple items, `language` omitted (defaults to `'en'`) | `it("axe: no violations in default state")` |
| 2 | Menu open (toggle button clicked, `aria-expanded="true"`) | `it("axe: no violations when menu is open")` |
| 3 | Active item present — one `MenuItem` has `linkIsActive: true` | `it("axe: no violations with an active menu item")` |
| 4 | No active item — all `MenuItem` entries have `linkIsActive: false` | `it("axe: no violations when no item is active")` |
| 5 | Nested children — at least one `MenuItem` has a non-empty `children` array | `it("axe: no violations with nested child items")` |
| 6 | Nested submenu open — parent expanded to reveal child items | `it("axe: no violations when nested submenu is open")` |
| 7 | `menuItems` provided as a JSON string | `it("axe: no violations when menuItems is a JSON string")` |
| 8 | `language="fr"` — French UI labels | `it("axe: no violations in French language mode")` |
| 9 | Single menu item (minimal list) | `it("axe: no violations with a single menu item")` |
| 10 | Many menu items (stress — 10+ items to exercise overflow scroll region) | `it("axe: no violations with many menu items")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **SEC-2**: `menuItems[*].href` and all nested child `href` values are URL props that must be sanitized via `sanitizeHref()`. The wrapper parses any JSON string, sanitizes all `href` values recursively, then re-serializes before forwarding to the upstream component.
- **WRAP-1**: All non-URL props forwarded unchanged, including `menuItems[*].onClickHandler` function references.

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
| Focus trapped within open panel | LWS · Focus Trap | Yes | `it("Tab does not escape the open panel to background content")` | Unit |
| Tab stays within panel through LWS event proxy | LWS · Focus Trap | Yes | `it("keyboard Tab stays within the open panel through LWS event proxy")` | **E2E (Playwright)** |
