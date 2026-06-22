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
| 4 | Renders the search input with role `searchbox` | `it("renders the search input with role searchbox")` |
| 5 | Renders a submit button accessible by name | `it("renders the submit button")` |
| 6 | Submit button label is in French when `language="fr"` | `it("renders submit button label in French when language is fr")` |
| 7 | `value` prop sets the initial input value | `it("uses value prop as initial input value")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `performSearch` callback through | `it("passes performSearch callback through")` |
| 2 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 3 | `performSearch` is called with the current input value string on form submit | `it("calls performSearch with the current input value on form submit")` |
| 4 | `customOnChange` is called with the new value string when the input changes | `it("calls customOnChange with new value on input change")` |
| 5 | `customOnBlur` is called when the input loses focus | `it("calls customOnBlur on input blur")` |
| 6 | `customOnFocus` is called when the input gains focus | `it("calls customOnFocus on input focus")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Input has a non-empty `id` when `elementId` is omitted (auto-generated) | `it("[A11Y-1] input has a non-empty id when elementId is omitted")` |
| 3 | Label `for` attribute matches input `id` (label/input association) | `it("[A11Y-1] label for attribute matches input id")` |
| 4 | No axe violations when `elementId` is omitted | `it("[A11Y-1] has no axe violations when elementId is omitted")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required. `value` is user input returned to the application, not rendered as HTML.
