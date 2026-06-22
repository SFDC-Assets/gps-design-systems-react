# OntarioBlockquote

## User Story

As a user reading an Ontario government page, I want quoted text from an external source presented in a visually distinct blockquote with an optional attribution, so that I can clearly distinguish cited content from the page's own prose.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `quote` | `string` | No* | — | The quoted text (alternative to slot content; *required if no slot children are provided) |
| `attribution` | `string` | No | — | Author or source name |
| `byline` | `string` | No | — | Additional attribution context (role, organisation, date) |
| `children` | `ReactNode` | No* | — | Slot content used as the quote text when `quote` prop is omitted |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required `quote` prop | `it("renders without crashing")` |
| 2 | Passes `quote` prop through | `it("passes quote prop through")` |
| 3 | Passes `attribution` prop through | `it("passes attribution prop through")` |
| 4 | Passes `byline` prop through | `it("passes byline prop through")` |
| 5 | Renders a `<blockquote>` root element | `it("renders a blockquote root element")` |
| 6 | Does not render attribution element when `attribution` is omitted | `it("renders without attribution element when attribution is omitted")` |
| 7 | Does not render byline element when `byline` is omitted | `it("renders without byline element when byline is omitted")` |
| 8 | Passes slotted text children through when `quote` prop is omitted | `it("passes slotted text children through as quote content")` |
| 9 | Passes `attribution` and `byline` props through when quote is provided via slot | `it("passes attribution and byline when quote is slotted")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `data-testid` through to the root element | `it("passes data-testid through to the root element")` |
| 2 | Merges consumer `className` onto the root element alongside the base class | `it("merges consumer className onto the root element")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations with attribution | `it("has no axe violations with attribution")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. All props are plain text strings — no URL or HTML props, no sanitization required.
- **WRAP-2**: The upstream component accepts the quote via **either** the `quote` attribute **or** unnamed slot children. Both forwarding paths must work. When `children` are provided without a `quote` prop, the slot content becomes the quote text; `attribution` and `byline` props remain independent of which quote mechanism is used.
