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

## Spec Conformance

- **SEC-2**: `menuItems[*].href` and all nested child `href` values are URL props that must be sanitized via `sanitizeHref()`. The wrapper parses any JSON string, sanitizes all `href` values recursively, then re-serializes before forwarding to the upstream component.
- **WRAP-1**: All non-URL props forwarded unchanged, including `menuItems[*].onClickHandler` function references.
