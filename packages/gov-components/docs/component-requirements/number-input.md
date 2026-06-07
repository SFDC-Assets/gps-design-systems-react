# NumberInput

## Overview
A form input for entering numeric values, with optional increment/decrement controls, min/max enforcement, and locale-aware formatting. More opinionated than a plain `<input type="number">` — provides consistent USWDS form field anatomy (label, hint, error) and prevents invalid input. Sources: Netherlands NL Design System `number-input`. Used in forms requiring quantity entry, year fields, and numeric filters.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `id` | `string` | Yes | — | Input id |
| `label` | `string` | Yes | — | Visible label |
| `name` | `string` | Yes | — | Input name attribute |
| `value` | `number \| ''` | No | — | Controlled value |
| `onChange` | `(value: number \| '') => void` | No | — | Change handler |
| `min` | `number` | No | — | Minimum allowed value |
| `max` | `number` | No | — | Maximum allowed value |
| `step` | `number` | No | `1` | Increment/decrement step |
| `showStepper` | `boolean` | No | `false` | Show +/− increment buttons |
| `hint` | `string` | No | — | Hint text |
| `error` | `string` | No | — | Inline error message |
| `required` | `boolean` | No | `false` | Marks field as required |
| `disabled` | `boolean` | No | `false` | Disables input |
| `prefix` | `string` | No | — | Text before input (e.g. "$") |
| `suffix` | `string` | No | — | Text after input (e.g. "miles") |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Full USWDS form field anatomy: label → optional hint → optional error → optional prefix + input + optional suffix
- `showStepper={true}`: − button on left, + button on right of input
- Input `type="text" inputmode="numeric" pattern="[0-9]*"` (not `type="number"` — avoids browser inconsistencies)

### Inputs
- User types in input: `onChange(parsedValue)` where parsedValue is the numeric value or `''` if empty/invalid text
- `+` stepper: `onChange(Math.min(value + step, max))`
- `−` stepper: `onChange(Math.max(value - step, min))`
- Non-numeric keystrokes: blocked at input level (only digits, minus, decimal point allowed)

### Events
- **`onChange`** `(value: number | '') => void`: fires on every valid change
- **`onBlur`** `(e) => void`: pass-through for blur validation

### Expected Reactions
- User types "abc": non-numeric chars filtered; input shows only valid chars
- User clears field: `onChange('')` fires
- `−` at min: button disabled; no `onChange`
- `+` at max: button disabled; no `onChange`

### Validation
- Inline error via `error` prop (consumer-managed validation)
- `min`/`max` enforced on stepper buttons (disable at boundary)
- `min`/`max` NOT enforced on direct keyboard entry (show error via `error` prop instead)
- `required` + empty on submit: show "Please enter a value" — consumer handles via `error` prop

### Accessibility
- `<input>` with `type="text"`, `inputmode="numeric"`, `pattern="[0-9]*"`
- `aria-valuemin={min}`, `aria-valuemax={max}`, `aria-valuenow={value}` on the input
- Stepper buttons: `aria-label="Increase {label}"` / `aria-label="Decrease {label}"`
- Disabled stepper buttons at boundary: `aria-disabled="true"` + `disabled`
- `prefix`/`suffix`: rendered in `<span>` with `aria-hidden="true"`; value read without prefix/suffix by screen readers (accessibility name is from label, not surrounding text)
- Error message: `aria-describedby` linking to error element
- WCAG 1.3.5: `autocomplete` attribute should be set by consumer for numeric personal data (e.g. `age`, `postal-code`)

### USWDS Conventions
- Root: `usa-form-group`
- Input wrapper: `usa-input-group` (for prefix/suffix/stepper layout)
- Input: `usa-input`
- Prefix/suffix: `usa-input-prefix`, `usa-input-suffix`
- Stepper buttons: `usa-number-input__stepper usa-button--unstyled`

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `id="qty"`, `label="Quantity"`, `name="qty"`, `value={1}`
- When: rendered
- Then: label + input with value 1; no stepper buttons (default)

**Scenario: Stepper buttons shown**
- Given: `showStepper={true}`, `value={5}`, `step={1}`
- When: rendered
- Then: − button on left; + button on right; both enabled

**Scenario: + button increments**
- Given: `value={5}`, `step={1}`, `max={10}`, `onChange` spy
- When: user clicks + button
- Then: `onChange(6)` called

**Scenario: − button at min is disabled**
- Given: `value={0}`, `min={0}`, `showStepper={true}`
- When: rendered
- Then: − button has `disabled` attribute

**Scenario: Non-numeric input filtered**
- Given: input focused; user types "abc"
- When: characters entered
- Then: input value remains empty/numeric only; "abc" not inserted

**Scenario: Clearing field fires onChange('')**
- Given: `value={5}`; user clears field
- When: field is empty
- Then: `onChange('')` called

**Scenario: Error state**
- Given: `error="Enter a number between 1 and 100"`
- When: rendered
- Then: error message visible; input has error styling

**Scenario: Prefix and suffix**
- Given: `prefix="$"`, `suffix="USD"`
- When: rendered
- Then: "$" visible before input; "USD" after; both `aria-hidden`

**Scenario: Stepper aria-labels**
- Given: `label="Number of applicants"`, `showStepper={true}`
- When: accessibility tree inspected
- Then: + button `aria-label="Increase Number of applicants"`, − button "Decrease Number of applicants"

## Edge Cases
- `value` as float with `step={0.5}`: increment/decrement rounds to `step` precision
- `min > max`: log console.warn; component renders but steppers behave unexpectedly — consumer bug
- `value` outside min/max range: input shows value; steppers clamp on next interaction; no forced correction on render
