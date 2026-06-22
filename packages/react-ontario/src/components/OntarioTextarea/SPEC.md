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
| `elementId` | `string` | No | — | Sets `id` on the element; returned by `getId()` |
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
| 8 | Renders controlled `value` in the native textarea | `it("renders controlled value in the native textarea")` |
| 9 | Caption label is linked to the textarea via `htmlFor`/`id` | `it("links caption label to textarea via htmlFor and id")` |
| 10 | `rows` defaults to `5` when not specified | `it("rows prop defaults to 5 when not specified")` |
| 11 | `cols` prop passes through to the native textarea | `it("passes cols prop through")` |
| 12 | `disabled` prop renders the textarea as disabled | `it("disabled prop makes the native textarea disabled")` |
| 13 | `errorMessage` causes an alert region to appear in the DOM | `it("errorMessage renders an alert region")` |
| 14 | `hintText` renders hint text below the label | `it("renders hintText below the label")` |
| 15 | When `value` is updated externally on the wrapper, the underlying web component reflects the new value | `it("reflects external value updates on the web component")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `hintText` sets `aria-describedby` on the textarea pointing to the hint element | `it("hintText sets aria-describedby on the textarea")` |
| 2 | `disabled` is `false` by default (textarea is not disabled when prop omitted) | `it("textarea is not disabled by default")` |
| 3 | `elementId` prop is forwarded and accessible as the element's id; `getId()` returns the same value | `it("elementId is forwarded and getId() returns it")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `inputValidator` through | `it("passes inputValidator prop through")` |
| 3 | `customOnChange` is called with the new string value when user types | `it("customOnChange is called with new value on input")` |
| 4 | `customOnBlur` is called once when the textarea loses focus | `it("customOnBlur is called once on blur")` |
| 5 | Blurring a required empty textarea triggers error display | `it("blurring required empty textarea shows error")` |
| 6 | The web component emits a custom `inputOnChange` event on change; the wrapper's `customOnChange` prop maps to this event | `it("customOnChange maps to the inputOnChange custom event")` |
| 7 | A native `input` event on the textarea keeps the host `value` in sync (value updates without a full change cycle) | `it("native input event keeps host value in sync")` |
| 8 | After a `change` event, the host element re-emits a synthetic `change` event with the updated value accessible on `event.target.value` | `it("host re-emits synthetic change event with updated value on target")` |

### Security

| # | Task | Test(s) |
|---|------|---------|

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |
| 3 | Sets `aria-invalid="true"` on the textarea when `errorMessage` is present | `it("sets aria-invalid=true when errorMessage is present")` |
| 4 | Sets `aria-required="true"` on the textarea when `required` is `true` | `it("[SC-3.3.2] sets aria-required=true when required=true")` |
| 5 | Does not set `aria-required` when `required` is `false` or omitted | `it("[SC-3.3.2] does not set aria-required when required is false")` |
| 6 | Does not render an empty `<label>` element when caption is omitted | `it("[A11Y] does not render empty label when caption is omitted")` |
| 7 | No axe violations when `errorMessage` is present | `it("has no axe violations when errorMessage is set")` |

## LWS Contract

### Effect Dependencies

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Re-rendering the component with a newly allocated function reference for any callback prop does not trigger a second render or an infinite render loop | `it("re-render with new callback function reference does not cause extra renders")` |
| 2 | No callback or object prop appears in a `useEffect` dependency array (primitive and ref values only) | `it("useEffect deps contain no function or object references")` |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (no optional props set) | `it("axe: no violations in default state")` |
| 2 | `required` is `true` | `it("axe: no violations when required is true")` |
| 3 | `errorMessage` is set | `it("axe: no violations when errorMessage is set")` |
| 4 | `disabled` is `true` | `it("axe: no violations when disabled")` |
| 5 | `hintText` is set | `it("axe: no violations when hintText is set")` |
| 6 | `hintExpander` is set | `it("axe: no violations when hintExpander is set")` |
| 7 | `charCount` is `true` and `maxlength` is set | `it("axe: no violations when charCount and maxlength are set")` |
| 8 | `caption` uses `captionType` of `large` | `it("axe: no violations when captionType is large")` |
| 9 | `caption` uses `captionType` of `heading` | `it("axe: no violations when captionType is heading")` |
| 10 | `language` is `'fr'` | `it("axe: no violations when language is fr")` |
| 11 | `required` is `true` and `errorMessage` is set (combined invalid+required state) | `it("axe: no violations when required and errorMessage are both set")` |

### Validity Handle

The component must expose standard HTML5 validation methods via `forwardRef` so host pages and LWC bridge callers can drive validation without direct DOM access.

| # | Constraint | Test(s) |
|---|---|---|
| 1 | `checkValidity()` returns `false` when the input is in an invalid state and `true` when valid | `it("ref.checkValidity() returns false when invalid")` |
| 2 | `reportValidity()` triggers the browser's native constraint UI and returns the validity state | `it("ref.reportValidity() triggers constraint UI and returns validity")` |
| 3 | `setCustomValidity(message)` sets a custom error message visible via the validity API | `it("ref.setCustomValidity() sets a custom validity message")` |
| 4 | Calling `setCustomValidity('')` clears the custom error | `it("ref.setCustomValidity('') clears the custom error")` |

## Platform Boundary Contract

### Import Isolation

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component source file contains zero `@salesforce/*` imports — the component is Salesforce-agnostic | `it("has no @salesforce/* imports (static analysis)")` |

### Controlled State

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The component holds no internal value state — the displayed value is determined exclusively by the `value` prop | `it("does not update displayed value unless the value prop changes")` |
| 2 | Typing into the input fires `onChange` (or the mapped custom event) but does not update the DOM value if the `value` prop is not updated by the caller | `it("typing fires onChange but does not mutate displayed value without prop update")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required. Mirrors `OntarioInput` pattern. `value` is user-entered text returned to the application, not rendered as HTML.
- **WRAP-2**: The upstream web component emits `inputOnChange` (not a standard DOM event) on textarea change. The React wrapper's `customOnChange` prop must attach to this custom event name on the web component element.
- **WRAP-3**: The upstream component exposes a public `getId()` method. The wrapper must forward a `ref` to the host web component element so callers can invoke `getId()` directly.

## i18n Context Contract

In a Salesforce UIBundle architecture the active locale is provided by `OntarioProvider` (or an equivalent global context such as `AppConfigProvider`), not passed per-component. The `language` prop must follow the **prop-override pattern**: read the active language from the global `OntarioContext` first, and allow an explicit `language` prop to override it.

| # | Constraint | Test(s) | Execution Tier |
|---|---|---|---|
| 1 | When `language` is omitted, the component reads the active language from `OntarioContext` (provided by `OntarioProvider`) | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| 2 | When `language` is explicitly provided, it overrides the value supplied by `OntarioContext` | `it("explicit language prop overrides OntarioContext value")` | Unit |
| 3 | Two components rendered inside the same `OntarioProvider` with no `language` prop both reflect the same context language | `it("both components reflect context language when no language prop is set")` | Unit |

## Testing Matrix

| Constraint | Category | Applicable | Test Required | Execution Tier |
|---|---|---|---|---|
| No function/object in `useEffect` deps | LWS | Yes | `it("re-render with new callback function reference does not cause extra renders")` | Unit |
| Programmatic focus via `queueMicrotask` | LWS · Focus | false | N/A — not an overlay component | — |
| Proxy `activeElement` safe | LWS · Focus | false | N/A | — |
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | false | N/A — no complex blur handling | — |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | true | `it("ref.checkValidity() returns false when invalid")` | Unit |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | false | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | true | `it("does not update displayed value unless the value prop changes")` | Unit |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
