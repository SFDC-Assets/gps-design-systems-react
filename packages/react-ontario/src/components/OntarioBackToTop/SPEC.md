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
| 3 | Renders the default English label text when no language prop is provided | `it("renders the default English label text")` |
| 4 | Renders the French label text when language is 'fr' | `it("renders the French label text when language is fr")` |
| 5 | Renders a link element (role="link" or `<a>` tag) | `it("renders a link element")` |
| 6 | The link href points to the page-top anchor | `it("link href points to page-top anchor")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults to English label when language prop is omitted | `it("defaults to English label when language is omitted")` |
| 2 | Renders English label when language='en' is explicit | `it("renders English label when language is en")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when language is 'fr' | `it("has no axe accessibility violations in French")` |

## Spec Conformance

- **WRAP-1**: Single-prop pass-through wrapper. No sanitization required — no URL or HTML props.
