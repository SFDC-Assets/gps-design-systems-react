# OntarioInput

## User Story

As a user filling out a government form, I want to enter text into a clearly labelled, accessible input field that gives me real-time validation feedback and clear error messages, so that I can submit accurate information to an Ontario government service.

## Domain Subcomponents

- **Caption** — The input's visible label; accepts a string or a `Caption` object with `captionText` and `captionType` (`default` | `large` | `heading`).
- **HintText** — Optional guidance displayed below the label; accepts a plain string or a `Hint` object.
- **HintExpander** — Collapsible hint panel for longer guidance; accepts a `HintExpander` object or JSON string.
- **InputWidth** — Constrains the visual width of the input to a fixed character count (2–20 chars or `default`).
- **Validation** — Optional async `inputValidator` function; when `enableLiveValidation` is true, fires after each change and updates the error state automatically.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `Caption \| string` | No | — | Field label |
| `type` | `'text' \| 'tel' \| 'email' \| 'password'` | No | `'text'` | HTML input type |
| `name` | `string` | No | — | Form field name |
| `value` | `string` | No | — | Controlled value |
| `required` | `boolean` | No | `false` | Marks field as required |
| `errorMessage` | `string` | No | — | Displayed error string |
| `hintText` | `string \| Hint` | No | — | Hint below label |
| `hintExpander` | `HintExpander \| string` | No | — | Collapsible hint panel |
| `inputWidth` | `'2-char-width' \| '3-char-width' \| '4-char-width' \| '5-char-width' \| '7-char-width' \| '10-char-width' \| '20-char-width' \| 'default'` | No | `'default'` | Visual width |
| `enableLiveValidation` | `boolean` | No | `false` | Enable real-time validation |
| `inputValidator` | `(value?: string) => Promise<{ errorMessage?: string } \| null \| undefined>` | No | — | Async validator |
| `requiredValidationMessage` | `string` | No | — | Custom required error text |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `elementId` | `string` | No | — | Sets `id` on the input |
| `customOnChange` | `(event: Event) => void` | No | — | Custom change handler |
| `customOnBlur` | `(event: Event) => void` | No | — | Custom blur handler |
| `customOnFocus` | `(event: Event) => void` | No | — | Custom focus handler |
| `customOnInput` | `(event: Event) => void` | No | — | Custom input handler |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with no props | `it("renders without crashing")` |
| 2 | Passes `caption` prop to the underlying component | `it("passes caption prop through")` |
| 3 | Passes `name` and `value` props through | `it("passes name and value props through")` |
| 4 | Renders with `errorMessage` prop passed through | `it("passes errorMessage prop through")` |
| 5 | Passes `hintText` prop through | `it("passes hintText prop through")` |

### Props / Variants

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `type` prop through (text, tel, email, password) | `it("passes type prop through")` |
| 2 | Passes `required` prop through | `it("passes required prop through")` |
| 3 | Passes `inputWidth` prop through | `it("passes inputWidth prop through")` |
| 4 | Passes `language` prop through | `it("passes language prop through")` |
| 5 | Passes `enableLiveValidation` prop through | `it("passes enableLiveValidation prop through")` |
| 6 | Passes `inputValidator` function through | `it("passes inputValidator prop through")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `customOnBlur` handler through | `it("passes customOnBlur handler through")` |
| 3 | Passes `customOnFocus` handler through | `it("passes customOnFocus handler through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |

## Spec Conformance

- **WRAP-1**: This is a pass-through wrapper. All props are forwarded unchanged to the upstream Stencil component; no Ontario-specific rendering logic is added in this layer.
- **NO-SANITIZE**: `value` is a controlled form value — it is the user's own input passed back to the application, not rendered as HTML. No sanitization is applied at the wrapper layer.
