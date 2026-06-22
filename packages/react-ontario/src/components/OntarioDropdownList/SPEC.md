# OntarioDropdownList

## User Story

As a user filling out an Ontario government form, I want to select a single value from a dropdown list with a clear label, optional hint, and accessible error messaging, so that I can make the correct choice from a predefined set of options.

## Domain Subcomponents

- **Caption** — Visible label; accepts a string or `Caption` object with `captionText` and `captionType` (`default` | `large` | `heading`).
- **DropdownOption** — Each option in the list: `value` (submitted), `label` (displayed), `disabled` (optional), `selected` (optional — overridden when `value` prop is also set).
- **HintText** — Optional guidance below the label; string or `Hint` object.
- **HintExpander** — Collapsible hint panel for longer guidance.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `caption` | `Caption \| string` | **Yes** | — | Field label |
| `name` | `string` | **Yes** | — | Form field name |
| `options` | `DropdownOption[] \| string` | **Yes** | — | Select options or JSON string |
| `value` | `string` | No | — | Currently selected value; overrides any `selected` flag on individual options; if value does not match any option the component warns and falls back to the first option |
| `required` | `boolean` | No | `false` | Marks field required |
| `isEmptyStartOption` | `boolean \| string` | No | `false` | When truthy, prepends a blank first option; when a non-empty string the string is used as the option label and the option value is `""` |
| `errorMessage` | `string` | No | — | Error message to display |
| `hintText` | `string \| Hint` | No | — | Hint below label |
| `hintExpander` | `HintExpander \| string` | No | — | Collapsible hint panel |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |
| `elementId` | `string` | No | — | Sets `id` on the element |
| `customOnChange` | `(event: Event) => void` | No | — | Custom change handler; maps to the upstream `dropdownOnChange` custom event (detail: `{ id, value }`) |
| `customOnBlur` | `(event: Event) => void` | No | — | Custom blur handler |
| `customOnFocus` | `(event: Event) => void` | No | — | Custom focus handler |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `caption` through | `it("passes caption prop through")` |
| 3 | Passes `name` through | `it("passes name prop through")` |
| 4 | Passes `options` array through | `it("passes options array through")` |
| 5 | Passes `required` through | `it("passes required prop through")` |
| 6 | Passes `errorMessage` through | `it("passes errorMessage prop through")` |
| 7 | Passes `hintText` through | `it("passes hintText prop through")` |
| 8 | Passes `isEmptyStartOption` through | `it("passes isEmptyStartOption through")` |
| 9 | Accepts `options` as a JSON string | `it("accepts options as JSON string")` |
| 10 | Renders each option as an `<option>` element with correct label and value | `it("renders options as option elements")` |
| 11 | Controlled `value` prop is reflected as the selected option | `it("renders controlled value as selected")` |
| 12 | Caption text is rendered and linked to the select via `htmlFor`/`id` | `it("links label to select via htmlFor and id")` |
| 13 | Does not render an empty `<label>` when caption is omitted or empty | `it("does not render empty label when caption omitted")` |
| 14 | Disabled individual option renders as disabled `<option>` | `it("renders disabled option as disabled")` |
| 15 | When `isEmptyStartOption` is a non-empty string, the first option label is that string and its value is `""` | `it("isEmptyStartOption string sets first option label and empty value")` |
| 16 | `value` prop overrides `selected: true` flag on an individual option | `it("value prop overrides selected flag on option")` |
| 17 | When `value` does not match any option, wrapper forwards it and the upstream component falls back to the first option with a console warning | `it("forwards non-matching value and upstream falls back to first option")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `disabled` prop (if supported) makes the underlying `<select>` disabled | `it("disabled prop disables the select element")` |

### Events

| # | Task | Test(s) |
|---|------|---------|
| 1 | Passes `customOnChange` handler through | `it("passes customOnChange handler through")` |
| 2 | Passes `customOnBlur` handler through | `it("passes customOnBlur handler through")` |
| 3 | `customOnChange` is called exactly once when the user selects an option | `it("customOnChange is called once on selection")` |
| 4 | `customOnChange` receives the change event | `it("customOnChange receives the change event")` |
| 5 | Passes `customOnFocus` handler through | `it("passes customOnFocus handler through")` |
| 6 | Upstream `dropdownOnChange` custom event carries `detail: { id, value }` — wrapper's `customOnChange` prop maps to this event name | `it("customOnChange maps to dropdownOnChange custom event with id and value in detail")` |
| 7 | Native `input` host event is emitted with `detail.value` equal to the selected option value | `it("native input event is emitted with detail.value on selection")` |
| 8 | Native `change` host event is emitted with `detail.value` equal to the selected option value | `it("native change event is emitted with detail.value on selection")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | No axe violations when `required` is true | `it("has no axe violations when required")` |
| 3 | No axe violations when `errorMessage` is set | `it("has no axe violations in error state")` |
| 4 | `aria-describedby` is set on the select when `hintText` is provided | `it("sets aria-describedby when hintText is present")` |
| 5 | `aria-invalid="true"` is present on the select when `errorMessage` is set | `it("sets aria-invalid true when errorMessage present")` |
| 6 | `aria-invalid` is absent or `false` when no `errorMessage` | `it("does not set aria-invalid when no errorMessage")` |
| 7 | `aria-required="true"` is set on the select when `required=true` | `it("sets aria-required true when required")` |
| 8 | `aria-required` is absent when `required` is false or omitted | `it("does not set aria-required when not required")` |

## LWS Contract

### Effect Dependencies

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Re-rendering the component with a newly allocated function reference for any callback prop does not trigger a second render or an infinite render loop | `it("re-render with new callback function reference does not cause extra renders")` |
| 2 | No callback or object prop appears in a `useEffect` dependency array (primitive and ref values only) | `it("useEffect deps contain no function or object references")` |

### Event Guarding

| # | Constraint | Test(s) |
|---|---|---|
| 1 | The blur handler does not call `relatedTarget.closest()` — dropdown/panel visibility is managed by an internal boolean flag, not by inspecting relatedTarget | `it("blur handler uses internal flag, not relatedTarget.closest()")` |
| 2 | Clicking an option in the open dropdown/panel does not close it prematurely before the selection registers | `it("clicking an option does not close the panel before selection fires")` |

## Accessibility Contract (AODA)

### ID Uniqueness

| # | Constraint | Test(s) |
|---|---|---|
| 1 | Two instances of this component rendered on the same page produce distinct, non-colliding `id` attributes (using React `useId()` as the ID source) | `it("two instances generate unique IDs")` |

### Axe Coverage

| # | Variant | Test(s) |
|---|---|---|
| 1 | Default (no optional props set) | `it("axe: no violations in default state")` |
| 2 | `required=true` | `it("axe: no violations when required")` |
| 3 | `errorMessage` set | `it("axe: no violations in error state")` |
| 4 | `disabled` select (disabled prop applied) | `it("axe: no violations when select is disabled")` |
| 5 | `isEmptyStartOption=true` (blank first option prepended) | `it("axe: no violations with empty start option")` |
| 6 | `isEmptyStartOption` as a non-empty string label | `it("axe: no violations with isEmptyStartOption string label")` |
| 7 | `hintText` provided (string) | `it("axe: no violations with hintText string")` |
| 8 | `hintText` provided as `Hint` object | `it("axe: no violations with hintText Hint object")` |
| 9 | `hintExpander` provided | `it("axe: no violations with hintExpander")` |
| 10 | `caption` as `Caption` object with `captionType=large` | `it("axe: no violations with Caption object captionType large")` |
| 11 | `caption` as `Caption` object with `captionType=heading` | `it("axe: no violations with Caption object captionType heading")` |
| 12 | `language=fr` | `it("axe: no violations with language fr")` |
| 13 | `required=true` and `errorMessage` set together | `it("axe: no violations when required and error message both set")` |
| 14 | Option with `disabled=true` in options array | `it("axe: no violations with a disabled individual option")` |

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

- **WRAP-1**: Pass-through wrapper. Option `label` and `value` are plain text strings — no sanitization required.
- **NO-SANITIZE**: `value` is the user's selection passed back to the application, not rendered as HTML.
- **EVENT-MAP**: `customOnChange` maps to the upstream `dropdownOnChange` custom event (not the generic `onChange`). The event detail carries `{ id: string, value: string }`.
- **VALUE-FALLBACK**: When `value` does not match any option the upstream component silently falls back to the first valid option and emits a console warning. The wrapper does not need to guard against this but tests should not assert a specific selected index when passing an invalid value.
- **VALUE-PRIORITY**: When both `value` prop and a `selected: true` flag on a `DropdownOption` are present, the `value` prop wins.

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
| Blur uses internal flag, not `relatedTarget` | LWS · Event Guard | true | `it("blur handler uses internal flag, not relatedTarget.closest()")` | Unit |
| Unique IDs via `useId()` | AODA | Yes | `it("two instances generate unique IDs")` | Unit |
| Axe sweep — all prop variants | AODA | Yes | Per-variant `it("axe: no violations in [variant]")` | Unit |
| `forwardRef` validity handle | AODA · Form | true | `it("ref.checkValidity() returns false when invalid")` | Unit |
| Zero `@salesforce/*` imports | Platform | Yes | `it("has no @salesforce/* imports (static analysis)")` | Unit (static analysis) |
| Lazy DOMPurify init | Platform · Security | false | N/A — no HTML content props | — |
| Controlled state only | Platform · Form | true | `it("does not update displayed value unless the value prop changes")` | Unit |
| Language read from OntarioContext when prop omitted | i18n | Yes | `it("reads language from OntarioContext when language prop is omitted")` | Unit |
| Explicit language prop overrides context | i18n | Yes | `it("explicit language prop overrides OntarioContext value")` | Unit |
