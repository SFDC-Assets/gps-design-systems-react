# OntarioCardCollection

## User Story

As a user browsing a listing of Ontario government content, I want multiple cards arranged in a consistent grid layout, so that I can compare items side by side and navigate to the one most relevant to me.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `cardsPerRow` | `1 \| 2 \| 3` | **Yes** | `3` | Number of cards per grid row |

## Slots / Children

Accepts `OntarioCard` components as children (slot-based). The wrapper passes children through to the underlying web component unchanged.

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `cardsPerRow` prop | `it("renders without crashing")` |
| 2 | Passes `cardsPerRow` prop through | `it("passes cardsPerRow prop through")` |
| 3 | Renders children passed into the component | `it("renders children")` |
| 4 | Renders the correct number of child cards | `it("renders the correct number of child cards")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Forwards `data-testid` to the root element | `it("forwards data-testid to the root element")` |
| 2 | Forwards `aria-label` to the root element | `it("forwards aria-label to the root element")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required. Child sanitization is the responsibility of each individual `OntarioCard`.
