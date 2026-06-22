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
| `caption` | `Caption \| string` | No | — | Field label; accepts a plain string or a JSON-serialisable `{ captionText, captionType? }` object |
| `type` | `'text' \| 'tel' \| 'email' \| 'password'` | No | `'text'` | HTML input type |
| `name` | `string` | No | — | Form field name |
| `value` | `string` | No | `''` | Controlled value; defaults to empty string when omitted |
| `required` | `boolean` | No | `false` | Marks field as required |
| `errorMessage` | `string` | No | — | Displayed error string |
| `hintText` | `string \| Hint` | No | — | Hint below label |
| `hintExpander` | `HintExpander \| string` | No | — | Collapsible hint panel |
| `inputWidth` | `'2-char-width' \| '3-char-width' \| '4-char-width' \| '5-char-width' \| '7-char-width' \| '10-char-width' \| '20-char-width' \| 'default'` | No | `'default'` | Visual width |
| `enableLiveValidation` | `boolean` | No | `false` | Enable real-time validation |
| `inputValidator` | `(value?: string) => Promise<{ errorMessage?: string } \| null \| undefined>` | No | — | Async validator |
| `requiredValidationMessage` | `string` | No | — | Custom required error text |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `elementId` | `string` | No | — | Sets `id` on the native input; also returned by the `getId()` public method |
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
| 6 | Renders controlled `value` in the native input element | `it("renders controlled value in the native input")` |
| 7 | Renders label text and links it to the input via `htmlFor`/`id` | `it("renders label text and links it to the input via htmlFor/id")` |
| 8 | Native input element has an `id` attribute when `elementId` is provided | `it("sets id attribute on the native input when elementId is provided")` |
| 9 | Renders `hintText` element in the DOM when provided | `it("renders hintText element in the DOM when provided")` |
| 10 | Does not render an empty `<label>` when `caption` prop is omitted | `it("does not render an empty label when caption is omitted")` |
| 11 | When no `value` is provided the native input defaults to an empty string | `it("defaults value to empty string when value prop is omitted")` |

### Props / Variants

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `type` prop through (text, tel, email, password) | `it("passes type prop through")` |
| 2 | Passes `required` prop through | `it("passes required prop through")` |
| 3 | Passes `inputWidth` prop through | `it("passes inputWidth prop through")` |
| 4 | Passes `language` prop through | `it("passes language prop through")` |
| 5 | Passes `enableLiveValidation` prop through | `it("passes enableLiveValidation prop through")` |
| 6 | Passes `inputValidator` function through | `it("passes inputValidator prop through")` |
| 7 | `disabled` prop makes the native input disabled | `it("disabled prop makes the native input disabled")` |
| 8 | `errorMessage` prop causes `aria-invalid="true"` on the native input | `it("errorMessage prop sets aria-invalid true on the native input")` |
| 9 | Sets `aria-describedby` on the native input referencing the hint element when `hintText` is provided | `it("sets aria-describedby referencing the hint element when hintText is provided")` |
| 10 | Sets `aria-required="true"` on the native input when `required` is `true` | `it("sets aria-required true on the native input when required is true")` |
| 11 | Does not set `aria-required` on the native input when `required` is `false` | `it("does not set aria-required when required is false")` |
| 12 | Passes `caption` as a JSON object (`{ captionText, captionType }`) and as a plain string | `it("passes caption as object and as plain string")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `customOnBlur` handler through | `it("passes customOnBlur handler through")` |
| 3 | Passes `customOnFocus` handler through | `it("passes customOnFocus handler through")` |
| 4 | `customOnChange` is called with the new value when the user types | `it("customOnChange is called with the new value when the user types")` |
| 5 | `customOnBlur` is called exactly once when the input loses focus | `it("customOnBlur is called once when the input loses focus")` |
| 6 | Blurring a `required` empty input shows an error message | `it("blurring a required empty input shows an error message")` |
| 7 | Upstream custom event `inputOnChange` is emitted by the component on keyboard change and the wrapper forwards it to `customOnChange` | `it("inputOnChange custom event is forwarded to customOnChange handler")` |

### Public Methods (ref forwarding)

| # | Task | Test(s) |
|---|------|---------|
| 1 | `getId()` returns the value of the `elementId` prop when called via a ref | `it("getId() returns elementId value via ref")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |
| 3 | `aria-invalid="true"` is present on the native input when `errorMessage` is set | `it("aria-invalid is true when errorMessage is set")` |
| 4 | `aria-invalid` is absent or `false` when no error | `it("aria-invalid is absent when no error")` |
| 5 | `aria-required="true"` is set on the native input when `required=true` | `it("[SC-3.3.2] sets aria-required true when required is true")` |
| 6 | `aria-required` is not set when `required` is omitted or `false` | `it("[SC-3.3.2] does not set aria-required when required is false")` |
| 7 | `aria-describedby` on the native input references the hint element id when `hintText` is provided | `it("aria-describedby references hint element id when hintText is provided")` |
| 8 | Does not render an empty `<label>` element when `caption` is omitted | `it("[A11Y] does not render an empty label when caption is omitted")` |

## Spec Conformance

- **WRAP-1**: This is a pass-through wrapper. All props are forwarded unchanged to the upstream Stencil component; no Ontario-specific rendering logic is added in this layer.
- **NO-SANITIZE**: `value` is a controlled form value — it is the user's own input passed back to the application, not rendered as HTML. No sanitization is applied at the wrapper layer.
- **EVENT-MAP**: The upstream component emits the custom DOM event `inputOnChange` (not the native `change` event). The wrapper must listen on `inputOnChange` and bridge it to the `customOnChange` prop callback.
- **PUBLIC-METHOD**: The upstream component exposes a `getId()` public method that returns the `elementId` prop value. The wrapper must forward this method via a ref so callers can retrieve the input's id programmatically.
