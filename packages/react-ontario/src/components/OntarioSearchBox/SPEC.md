# OntarioSearchBox

## User Story

As a user on an Ontario government site, I want to enter a search query into a clearly labelled search box and submit it, so that I can find relevant content or services.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `placeholder` | `string` | No | — | Input placeholder text |
| `value` | `string` | No | — | Controlled input value |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `elementId` | `string` | No | — | Sets `id` on the input |
| `performSearch` | `(searchQuery: string) => Promise<void>` | No | — | Async callback called on form submit |
| `customOnChange` | `(event: Event) => void` | No | — | Custom change handler |
| `customOnBlur` | `(event: Event) => void` | No | — | Custom blur handler |
| `customOnFocus` | `(event: Event) => void` | No | — | Custom focus handler |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing | `it("renders without crashing")` |
| 2 | Passes `placeholder` through | `it("passes placeholder prop through")` |
| 3 | Passes `language` through | `it("passes language prop through")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `performSearch` callback through | `it("passes performSearch callback through")` |
| 2 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required. `value` is user input returned to the application, not rendered as HTML.
