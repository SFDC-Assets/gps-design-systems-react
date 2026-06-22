# OntarioBackToTop

## User Story

As a user who has scrolled to the bottom of a long Ontario government page, I want a visible "Back to top" button that returns me to the top of the page, so that I can navigate the page efficiently without manually scrolling.

## Domain Subcomponents

- **Language** — Controls the button's label text in English (`'en'`) or French (`'fr'`).

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `language` prop through | `it("passes language prop through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **WRAP-1**: Single-prop pass-through wrapper. No sanitization required — no URL or HTML props.
