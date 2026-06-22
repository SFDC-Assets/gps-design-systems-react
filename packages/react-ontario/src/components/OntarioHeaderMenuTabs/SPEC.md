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

## Testing Matrix

| Constraint | Category | Applicable | Test Required |
|---|---|---|---|
| No function/object in `useEffect` deps | LWS | Yes | `it("re-render with new callback function reference does not cause extra renders")` |
| Programmatic focus via `queueMicrotask` | LWS · Focus | true | `it("programmatic focus uses queueMicrotask not setTimeout")` |
| Proxy `activeElement` safe | LWS · Focus | true | `it("handles proxy or disconnected activeElement without crashing")` |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | false | N/A — no complex blur handling |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` |
| `forwardRef` validity handle | AODA · Form | false | N/A — not a form input |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` |
| Lazy DOMPurify init | Platform · Security | false | N/A — no HTML content props |
| Controlled state only | Platform · Form | false | N/A — not a form input |
