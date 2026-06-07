# PrivacyAgreement

## Overview
A Privacy Act consent checkbox placed just above the form submit button on any government form that collects Personally Identifiable Information (PII). Enforced by the Privacy Act of 1974 — users must acknowledge the privacy policy before submitting. Distinct from `StatementOfTruth` (which requires a typed name attestation) — this is purely a checkbox acknowledgment with a required link to the privacy notice. Sources: VA.gov (documented component), CA DMV, NY.gov forms.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `privacyPolicyHref` | `string` | Yes | — | URL of the privacy notice/policy |
| `privacyPolicyLabel` | `string` | No | `'privacy policy'` | Link text within the statement |
| `statement` | `string \| ReactNode` | No | — | Custom statement text; overrides default |
| `checked` | `boolean` | Yes | — | Controlled checked state |
| `onChange` | `(checked: boolean) => void` | Yes | — | Called when checkbox state changes |
| `error` | `string` | No | — | Error message when unchecked on submit |
| `id` | `string` | No | `'privacy-agreement'` | Checkbox input id |
| `required` | `boolean` | No | `true` | Marks as required (default true — always required) |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Checkbox input + label containing the privacy statement with embedded privacy policy link
- Default statement: "I have read and agree to the [privacy policy]." — link opens in a new tab
- Optional error message below checkbox when unchecked on submit attempt
- Privacy policy link always opens in new tab with `target="_blank" rel="noopener noreferrer"`

### Inputs
- `checked`: controlled; consumer manages state
- `onChange(true|false)`: fires on checkbox change

### Events
- **`onChange`** `(checked: boolean) => void`: fires on every state change

### Expected Reactions
- Check: `onChange(true)` fired; form can proceed to submit
- Uncheck: `onChange(false)` fired
- Submit attempt while unchecked: consumer sets `error` prop; error message appears; focus moves to checkbox

### Validation
- Checkbox must be checked to allow form submission — enforced by consumer via `error` prop
- `privacyPolicyHref` must be a valid URL — TypeScript enforces non-empty string

### Accessibility
- Standard USWDS checkbox: `<input type="checkbox">` + `<label>`
- Privacy policy link inside label: `aria-label="Privacy policy (opens in a new tab)"` or adjacent visually-hidden text "(opens in a new tab)"
- Link opens new tab: `target="_blank"`; must announce new-tab behavior to screen readers
- `error`: `role="alert"` on error element; `aria-describedby` on input pointing to error id
- WCAG 2.1.1: checkbox keyboard operable (Space to check/uncheck)
- WCAG 2.4.4: link text "privacy policy" is descriptive in context of the full label

### USWDS Conventions
- Root: `usa-form-group`
- Checkbox: `usa-checkbox`
- Input: `usa-checkbox__input`
- Label: `usa-checkbox__label`
- Privacy link: `usa-link` inside label
- Error: `usa-error-message`

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `privacyPolicyHref="/privacy"`, `checked={false}`, `onChange` spy
- When: rendered
- Then: unchecked checkbox; label text with "privacy policy" link to "/privacy"

**Scenario: Checking fires onChange(true)**
- Given: `checked={false}`; `onChange` spy
- When: user clicks checkbox
- Then: `onChange(true)` called

**Scenario: Privacy policy link opens new tab**
- Given: rendered
- When: link rendered
- Then: `target="_blank"` and `rel="noopener noreferrer"` on link

**Scenario: Link announces new tab to screen reader**
- Given: privacy policy link
- When: accessibility tree inspected
- Then: link accessible name includes "(opens in a new tab)"

**Scenario: Error shown when unchecked on submit**
- Given: `checked={false}`; `error="You must agree to the privacy policy to continue"`
- When: `error` prop set
- Then: error message visible; `role="alert"` on error element

**Scenario: Checked enables form proceed**
- Given: `checked={true}`; `error` not provided
- When: rendered
- Then: no error; checkbox checked

**Scenario: Custom statement text**
- Given: `statement="I acknowledge that my information will be processed per the agency privacy notice."`
- When: rendered
- Then: custom statement text shown; privacy policy link still present (or consumer includes it in statement ReactNode)

**Scenario: Space key toggles checkbox**
- Given: checkbox focused; `checked={false}`
- When: user presses Space
- Then: `onChange(true)` called

**Scenario: id used for label association**
- Given: `id="privacy-cb"`
- When: rendered
- Then: `<input id="privacy-cb">` and `<label for="privacy-cb">` present

## Edge Cases
- `statement` as ReactNode containing its own privacy policy link: valid; consumer responsible for including `privacyPolicyHref` in the custom statement
- Multiple PrivacyAgreement on same page: each has unique id (auto-suffix if id collides); documented as anti-pattern
- `required={false}`: valid but unusual; renders without required indicator; consumer must decide if consent is optional
