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

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes all `menuItems[*].href` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes all menuItem hrefs")` |
| 2 | Sanitizes nested child `menuItems[*].children[*].href` | `it("sanitizes nested child hrefs")` |
| 3 | Allows `https:` hrefs unchanged | `it("allows https hrefs unchanged")` |
| 4 | Sanitizes when `menuItems` is provided as a JSON string | `it("sanitizes hrefs in JSON string input")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **SEC-2**: `menuItems[*].href` and all nested child `href` values are URL props that must be sanitized via `sanitizeHref()`. The wrapper parses any JSON string, sanitizes all `href` values recursively, then re-serializes before forwarding to the upstream component.
- **WRAP-1**: All non-URL props forwarded unchanged.
