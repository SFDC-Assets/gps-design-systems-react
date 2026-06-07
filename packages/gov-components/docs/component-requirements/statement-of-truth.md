# StatementOfTruth

## Overview
A legal attestation component placed just before the final form submission. The user types their full name (matching an earlier name entry) and checks a certification checkbox to affirm the accuracy of their submission under penalty of law. Required on any government form where submission carries legal weight. Sources: VA.gov (documented component), CA DMV, federal benefit applications. No equivalent in USWDS.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `statementText` | `string \| ReactNode` | Yes | — | The legal statement text the user is attesting to |
| `nameToMatch` | `string` | No | — | Expected name for validation (from earlier in the form); if omitted, any non-empty name accepted |
| `nameLabel` | `string` | No | `'Your full name'` | Label for the name input |
| `nameHint` | `string` | No | — | Hint text for name input (e.g. "Enter your name as it appears above") |
| `checkboxLabel` | `string \| ReactNode` | Yes | — | Certification checkbox label text |
| `onValidChange` | `(valid: boolean) => void` | No | — | Fires when name+checkbox validity changes |
| `nameError` | `string` | No | — | External error override for name field |
| `checkboxError` | `string` | No | — | External error override for checkbox |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Heading: "Statement of truth" (or equivalent) at the appropriate heading level
- Statement text block (the legal language the user is attesting to)
- Text input: "Your full name" (not a password field; characters visible; not autocomplete-filled)
- Certification checkbox + label
- Both fields are required; validation deferred until form submission attempt

### Validation
- Name field: non-empty required; if `nameToMatch` provided, performs case-insensitive comparison after trimming whitespace
  - Match error: "Enter your name exactly as it appears above" (two-word error per VA spec)
  - Mismatch error: "The name you entered doesn't match the name provided earlier in the form"
- Checkbox: must be checked to submit
  - Unchecked error: "You must certify that the information is correct to continue"

### Interactions
- Name input: standard text input behavior; `autocomplete="off"` to prevent browser autofill
- Checkbox: standard check/uncheck
- Validation fires on blur for name; on change for checkbox (immediate feedback on check)
- `onValidChange(true)` fires when both fields are valid; `onValidChange(false)` when either is invalid

### States
- **Default**: both fields empty, no errors shown
- **Name filled, checkbox unchecked**: partially valid
- **Name mismatch error**: name field shows error
- **Checkbox unchecked error**: checkbox shows error
- **Both valid**: `onValidChange(true)` fired; form can proceed

### Accessibility
- Name input follows full USWDS form field anatomy: label → hint → error → input
- Checkbox follows USWDS checkbox anatomy: input → label + error below
- Name `id` referenced by label `for`; error by `aria-describedby`
- Checkbox `id` referenced by label `for`
- Error messages associated via `aria-describedby`
- `autocomplete="off"` on name input — prevent autofill since user must consciously type name
- The entire component should be within a `<fieldset>` with legend "Statement of truth" to group the related fields
- WCAG 3.3.1: both error messages describe what's wrong and how to fix it

### USWDS Conventions
- Root `<fieldset>`: `usa-fieldset`
- Legend: `usa-legend`
- Statement text: `usa-prose`
- Name input: `usa-input` with `usa-form-group`
- Checkbox: `usa-checkbox`
- Error: `usa-error-message`

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `statementText="I certify..."`, `checkboxLabel="I agree"`
- When: rendered
- Then: statement text, name input with "Your full name" label, and certification checkbox all visible

**Scenario: Empty name — required error on submit**
- Given: name field empty; form submission attempted
- When: validation runs
- Then: "Enter your full name" error on name input

**Scenario: Name mismatch when nameToMatch provided**
- Given: `nameToMatch="Jane Smith"`; user types "John Doe"
- When: validation runs
- Then: mismatch error shown on name input

**Scenario: Case-insensitive name match**
- Given: `nameToMatch="Jane Smith"`; user types "jane smith"
- When: validation runs
- Then: no error — names match (case-insensitive)

**Scenario: Whitespace trimmed in comparison**
- Given: `nameToMatch="Jane Smith"`; user types " Jane Smith "
- When: validation runs
- Then: no error — trimmed values match

**Scenario: Unchecked checkbox error**
- Given: name filled and valid; checkbox unchecked; submit attempted
- When: validation runs
- Then: error "You must certify..." shown on checkbox

**Scenario: Both valid — onValidChange(true) fires**
- Given: `onValidChange` spy; name matches; checkbox checked
- When: validation runs
- Then: `onValidChange(true)` called

**Scenario: Checkbox change triggers immediate validation**
- Given: both fields valid; user unchecks checkbox
- When: checkbox unchecked
- Then: `onValidChange(false)` fires immediately

**Scenario: autocomplete="off" on name input**
- Given: any StatementOfTruth
- When: input rendered
- Then: input has `autocomplete="off"` attribute

**Scenario: Fields grouped in fieldset**
- Given: component rendered
- When: DOM inspected
- Then: name input and checkbox are within a `<fieldset>` with a `<legend>`

## Edge Cases
- `nameToMatch` with special characters (accents, hyphens): comparison uses Unicode-aware case folding
- `statementText` as ReactNode: renders without escaping (consumer responsible for safe content)
- Multiple StatementOfTruth on same form: each has independent state; `id` props must be unique (component auto-generates unique ids)
