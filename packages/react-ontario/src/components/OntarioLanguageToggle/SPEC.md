# OntarioLanguageToggle

## User Story

As a user visiting an Ontario government page, I want to switch the interface language between English and French via a clearly labelled toggle link, so that I can access content in my preferred official language.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `url` | `string` | **Yes** | — | URL for the alternate language version; **sanitized via `sanitizeHref()`** |
| `language` | `'en' \| 'fr'` | **Yes** | — | Current active language; determines the toggle label |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `language` through | `it("passes language prop through")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `url` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes url — blocks javascript:")` |
| 2 | Sanitizes `url` — blocks `data:` | `it("sanitizes url — blocks data:")` |
| 3 | Allows `https:` URL unchanged | `it("allows https url unchanged")` |
| 4 | Allows relative URL unchanged | `it("allows relative url unchanged")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **SEC-2**: `url` is a navigation href and must be sanitized via `sanitizeHref()` before forwarding to the upstream component.
- **WRAP-1**: `language` forwarded unchanged.
