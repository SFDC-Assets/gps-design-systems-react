# OntarioHeaderMenuTabs

## User Story

As a user navigating an Ontario government application header, I want clearly labelled navigation tabs so that I can switch between major sections without loading a new page or losing application context.

## Domain Subcomponents

- **MenuItem** — Each tab entry: `title` (visible label), `href` (navigation URL, **sanitized via `sanitizeHref()`**), `linkIsActive` (highlights the current tab), and an optional nested `children` array with the same structure.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `menuItems` | `MenuItem[] \| string` | **Yes** | — | Navigation tab definitions or JSON string |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `menuItems` | `it("renders without crashing")` |
| 2 | Passes `language` through | `it("passes language prop through")` |
| 3 | Accepts `menuItems` as a JSON string | `it("accepts menuItems as JSON string")` |
| 4 | Renders a visible label for each menu item | `it("renders all menu item labels")` |
| 5 | First item is active by default; its panel is visible and others are hidden | `it("first tab active by default; its panel visible, others hidden")` |
| 6 | Clicking a tab makes it active and shows its panel while hiding others | `it("clicking a tab makes it active and shows its panel")` |
| 7 | Nested children submenu is visually hidden by default using a CSS class, not the HTML hidden attribute | `it("submenu is visually hidden by default using CSS class not hidden attribute")` |
| 8 | Clicking a parent item with children opens its submenu | `it("clicking a parent item opens its submenu")` |
| 9 | Clicking an already-open parent item closes its submenu (toggle behavior) | `it("clicking open parent item toggles submenu closed")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `linkIsActive: true` on a menu item adds `aria-current="page"` to its link | `it("active menu item has aria-current=page")` |
| 2 | `language="fr"` switches visible labels to French | `it("language fr switches labels to French")` |
| 3 | `language` defaults to `'en'` when omitted | `it("language defaults to en when omitted")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes all `menuItems[*].href` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes all menuItem hrefs")` |
| 2 | Sanitizes nested child `menuItems[*].children[*].href` | `it("sanitizes nested child hrefs")` |
| 3 | Allows `https:` hrefs unchanged | `it("allows https hrefs unchanged")` |
| 4 | Sanitizes when `menuItems` is provided as a JSON string | `it("sanitizes hrefs in JSON string input")` |
| 5 | Blocked `javascript:` href renders as `#` (safe fallback) | `it("javascript href renders as # fallback")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Pressing Escape closes an open submenu and resets `aria-expanded` to `"false"` | `it("Escape closes open submenu")` |
| 2 | ArrowRight moves focus to the next top-level tab and activates it | `it("ArrowRight moves to next tab")` |
| 3 | ArrowLeft moves focus to the previous top-level tab and activates it | `it("ArrowLeft moves to previous tab")` |
| 4 | ArrowRight wraps from the last tab to the first tab | `it("ArrowRight wraps from last to first tab")` |
| 5 | Home key moves focus and activation to the first tab | `it("Home key moves to first tab")` |
| 6 | End key moves focus and activation to the last tab | `it("End key moves to last tab")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Tab button has `aria-expanded="true"` when its submenu is open | `it("open parent item has aria-expanded=true")` |
| 3 | Tab button has `aria-expanded="false"` when its submenu is closed | `it("closed parent item has aria-expanded=false")` |
| 4 | Each tab button has `aria-controls` pointing to its panel's id | `it("tab aria-controls resolves to panel id")` |
| 5 | Each panel has `aria-labelledby` pointing to its tab button's id | `it("panel aria-labelledby resolves to tab id")` |
| 6 | Active tab has `aria-selected="true"`; inactive tabs have `aria-selected="false"` | `it("active tab has aria-selected true, others false")` |
| 7 | Tab panel has `role="tabpanel"` and `tabindex="0"` | `it("panel has role tabpanel and tabindex 0")` |
| 8 | The tab list container has an accessible `aria-label` | `it("tablist has aria-label")` |
| 9 | Submenu items are reachable via role queries (not removed from accessibility tree when closed) | `it("closed submenu items remain in accessibility tree")` |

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
| 1 | Default (menuItems array, language=en, no active item) | `it("axe: no violations in default state")` |
| 2 | First item active (`linkIsActive: true` on first menu item) | `it("axe: no violations when first item is active")` |
| 3 | Middle item active (`linkIsActive: true` on a non-first menu item) | `it("axe: no violations when a middle item is active")` |
| 4 | Parent item with children — submenu closed | `it("axe: no violations with parent item submenu closed")` |
| 5 | Parent item with children — submenu open | `it("axe: no violations with parent item submenu open")` |
| 6 | `language="fr"` | `it("axe: no violations in French language variant")` |
| 7 | `menuItems` supplied as a JSON string | `it("axe: no violations when menuItems is a JSON string")` |
| 8 | Multiple top-level tabs (3 or more) | `it("axe: no violations with multiple tabs")` |
| 9 | Tab panel focused (tabindex=0 panel receives focus) | `it("axe: no violations with tab panel focused")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

## Spec Conformance

- **SEC-2**: `menuItems[*].href` and all nested child `href` values are URL props that must be sanitized via `sanitizeHref()`. The wrapper parses any JSON string, sanitizes all `href` values recursively, then re-serializes before forwarding to the upstream component.
- **WRAP-1**: All non-URL props forwarded unchanged.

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
| Programmatic focus via `queueMicrotask` | LWS · Focus | true | `it("programmatic focus uses queueMicrotask not setTimeout")` | Unit |
| Proxy `activeElement` safe | LWS · Focus | true | `it("handles proxy or disconnected activeElement without crashing")` | Unit |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | false | N/A — no complex blur handling | — |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | false | N/A — not a form input | — |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | false | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | false | N/A — not a form input | — |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
| No createPortal to document.body | LWS · Portal | Yes | `it("renders floating panel without a createPortal call (static analysis)")` | Unit (static analysis) |
| Floating panel mounts without LWS body-mutation errors | LWS · Portal | Yes | `it("renders floating panel without throwing LWS document.body mutation errors")` | **E2E (Playwright)** |
| Z-index token applied to floating panel | LWS · Z-Index | Yes | `it("applies the designated z-index token to the floating panel container")` | Unit |
| Floating panel stacks above Salesforce platform UI | LWS · Z-Index | Yes | `it("floating panel stacks above Salesforce platform header elements")` | **E2E (Playwright)** |
| Focus trapped within open panel | LWS · Focus Trap | Yes | `it("Tab does not escape the open panel to background content")` | Unit |
| Tab stays within panel through LWS event proxy | LWS · Focus Trap | Yes | `it("keyboard Tab stays within the open panel through LWS event proxy")` | **E2E (Playwright)** |
