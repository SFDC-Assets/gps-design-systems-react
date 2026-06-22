# OntarioBackToTop

## User Story

As a user who has scrolled to the bottom of a long Ontario government page, I want a visible "Back to top" button that returns me to the top of the page, so that I can navigate the page efficiently without manually scrolling.

## Domain Subcomponents

- **Language** — Controls the button's label text in English (`'en'`) or French (`'fr'`).

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language; controls the accessible label on the underlying `<button>` |

> **Note (upstream confirmed):** The web component renders a `<button>` element — not an `<a>` tag. There is no `href` prop. The default English `aria-label` produced by the upstream component is `"Scroll back to the top"`.

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `language` prop through | `it("passes language prop through")` |
| 3 | Renders the default English label text when no language prop is provided | `it("renders the default English label text")` |
| 4 | Renders the French label text when language is 'fr' | `it("renders the French label text when language is fr")` |
| 5 | The underlying web component renders an interactive element (the wrapper forwards props; the web component itself renders a `<button>`, not an `<a>` — do not assert shadow DOM structure) | `it("wrapper renders an ontario-back-to-top web component element")` |
| 6 | The wrapper does not pass an href prop (no href prop exists on this component) | `it("does not forward an href prop to the web component")` |
| 7 | Default render (no props) produces a web component with no explicit language attribute set | `it("omitting language produces web component with no language attribute")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Defaults to English label when language prop is omitted | `it("defaults to English label when language is omitted")` |
| 2 | Renders English label when language='en' is explicit | `it("renders English label when language is en")` |
| 3 | Forwards language='fr' to the web component attribute | `it("forwards language fr to web component attribute")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when language is 'fr' | `it("has no axe accessibility violations in French")` |

## Spec Conformance

- **WRAP-1**: Single-prop pass-through wrapper. No sanitization required — no URL or HTML props.
- **UPSTREAM-CONFIRMED**: Upstream Stencil spec (`ontario-back-to-top.spec.tsx`) confirms the web component renders a `<button aria-label="Scroll back to the top">` by default with no props. Our wrapper tests verify prop forwarding only — never shadow DOM structure.
