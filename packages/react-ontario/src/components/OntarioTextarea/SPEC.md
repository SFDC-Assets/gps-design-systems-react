# OntarioTextarea

## User Story

As a user filling out an Ontario government form, I want a multi-line text area with a clear label, optional hint, character counter, and accessible error messaging so that I can enter longer free-text responses.

## Domain Subcomponents

- **Caption** — Field label; accepts a string or `Caption` object with `captionText` and `captionType` (`default` | `large` | `heading`).
- **inputValidator** — Optional async function receiving the current value; returns an error message string or null.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `Caption \| string` | **Yes** | — | Field label |
| `name` | `string` | **Yes** | — | Form field name |
| `value` | `string` | No | — | Controlled textarea value |
| `rows` | `number` | No | `5` | Visible row count |
| `cols` | `number` | No | — | Column width hint |
| `maxlength` | `number` | No | — | Max character limit |
| `charCount` | `boolean` | No | `false` | Whether to show character count |
| `required` | `boolean` | No | `false` | Marks field as required |
| `errorMessage` | `string` | No | — | Error message to display |
| `hintText` | `string` | No | — | Hint below label |
| `hintExpander` | `HintExpander \| string` | No | — | Collapsible hint panel |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `elementId` | `string` | No | — | Sets `id` on the element |
| `disabled` | `boolean` | No | `false` | Disables the textarea |
| `inputValidator` | `(value: string) => Promise<string \| null>` | No | — | Async validation function |
| `customOnChange` | `(event: Event) => void` | No | — | Custom change handler |
| `customOnBlur` | `(event: Event) => void` | No | — | Custom blur handler |
| `customOnFocus` | `(event: Event) => void` | No | — | Custom focus handler |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `caption` through | `it("passes caption prop through")` |
| 3 | Passes `name` through | `it("passes name prop through")` |
| 4 | Passes `required` through | `it("passes required prop through")` |
| 5 | Passes `errorMessage` through | `it("passes errorMessage prop through")` |
| 6 | Passes `rows` through | `it("passes rows prop through")` |
| 7 | Passes `maxlength` through | `it("passes maxlength prop through")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `inputValidator` through | `it("passes inputValidator prop through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required. Mirrors `OntarioInput` pattern. `value` is user-entered text returned to the application, not rendered as HTML.
