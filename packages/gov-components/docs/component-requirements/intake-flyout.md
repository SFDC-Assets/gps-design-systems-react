# IntakeFlyout

## Overview
A multi-step account/contact creation form displayed in a side flyout (Drawer) panel. Used to create new Salesforce Account or Contact records during case intake without leaving the current page context. Replaces the `cfCreateAccountFlyoutLongIntake`, `cfCreateContactAndAccountLongIntake`, and `cfCreateContactFlyoutLongIntake` LWC family from the GOV_IDO_AI_TEST org. Applicable to Constituent Self-Service, Justice Portal, and Service Provider Portal sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `open` | `boolean` | Yes | — | Controlled open state |
| `onClose` | `() => void` | Yes | — | Called when flyout should close |
| `onSubmit` | `(data: IntakeFormData) => Promise<void>` | Yes | — | Called with form data on final submit |
| `mode` | `'account' \| 'contact' \| 'account-and-contact'` | No | `'contact'` | Which record type(s) to create |
| `prefillData` | `Partial<IntakeFormData>` | No | — | Pre-populated field values |
| `heading` | `string` | No | Auto from mode | Flyout panel heading |
| `submitLabel` | `string` | No | `'Create record'` | Final submit button label |
| `className` | `string` | No | — | Additional CSS classes |

### IntakeFormData type
```ts
{
  // Contact fields
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  // Account fields
  organizationName?: string;
  accountType?: string;
  address?: AddressFields;
  // Shared
  notes?: string;
}
```

## Behavior Specifications

### Rendering
- Uses `Drawer` component for the flyout panel
- Multi-step form with `StepProgressBar` indicating position
- Step 1 (contact): Personal information — first name, last name, email, phone, DOB
- Step 2 (account): Organization — name, type, address
- Step 3: Review — `SummaryList` of all entered data + confirm
- Only relevant steps shown per `mode`
- `prefillData` pre-populates fields; `PrefillNotice` shown above prefilled sections

### Inputs
- Each step: form fields with USWDS anatomy (label, hint, error)
- Back button: returns to previous step
- Next / Submit buttons at bottom

### Events
- **`onSubmit`** `(data: IntakeFormData) => Promise<void>`: async; fires on final step submit; component shows spinner during pending state
- **`onClose`** `() => void`: fires on close button, overlay click, or Escape
- **`onStepChange`** `(step: number) => void` (optional): fires on each step transition

### Expected Reactions
- "Next" on valid step → advance to next step; `onStepChange` fires
- "Next" on invalid step → `ErrorSummary` shown; fields highlighted; no advance
- Final step "Submit" → `onSubmit(data)` called; loading state on button; success → `onClose()` + optional success toast
- Error from `onSubmit` Promise rejection → error message shown in panel; form not closed

### Validation
- Contact mode step 1: `firstName`, `lastName` required; `email` required and format-validated; `phone` optional
- Account mode: `organizationName` required
- All validation: inline via `error` prop on each field; `ErrorSummary` at step top on advance attempt

### Accessibility
- Uses `Drawer` for full focus trap and focus management
- `StepProgressBar` shows progress; announces step to screen reader
- `ErrorSummary` mounts at top of step on validation failure; auto-focuses
- Review step: `SummaryList` with "Change" links back to relevant steps
- Submit button: `aria-busy="true"` while `onSubmit` pending
- All form fields follow USWDS form field accessibility patterns

### USWDS Conventions
- Composed from: `Drawer` + `StepProgressBar` + USWDS form fields + `SummaryList` + `ErrorSummary`
- No new CSS classes needed beyond component compositions

## Test Scenarios (Given/When/Then)

**Scenario: Opens via Drawer**
- Given: `open={true}`, `mode="contact"`
- When: rendered
- Then: Drawer open; "Create contact" heading; step 1 form fields visible

**Scenario: Step 1 validation — required fields**
- Given: first step; all fields empty
- When: user clicks "Next"
- Then: `ErrorSummary` appears; required fields highlighted; no advance

**Scenario: Valid step 1 advances**
- Given: firstName="Jane", lastName="Smith", email="j@example.gov"
- When: user clicks "Next"
- Then: step 2 shown; `StepProgressBar` advances

**Scenario: Back returns to previous step with data preserved**
- Given: user on step 2; clicks "Back"
- When: back clicked
- Then: step 1 shown; previously entered data still present

**Scenario: Review step shows SummaryList**
- Given: all steps completed
- When: review step shown
- Then: `SummaryList` with all entered values + "Change" links

**Scenario: Submit fires onSubmit with form data**
- Given: all steps valid; final step; `onSubmit` spy
- When: "Create record" clicked
- Then: `onSubmit({firstName:'Jane', lastName:'Smith', email:'j@example.gov', ...})` called

**Scenario: Spinner during submit**
- Given: `onSubmit` returns a pending Promise
- When: submit button clicked and Promise pending
- Then: submit button shows spinner; `aria-busy="true"` on button

**Scenario: onSubmit error shows error in panel**
- Given: `onSubmit` rejects with an error
- When: rejection
- Then: error message shown in flyout; flyout does not close

**Scenario: Prefill shows PrefillNotice**
- Given: `prefillData={firstName:'Jane', lastName:'Smith'}`
- When: rendered
- Then: fields prefilled; `PrefillNotice` visible explaining the data source

**Scenario: account-and-contact mode shows both steps**
- Given: `mode="account-and-contact"`
- When: rendered
- Then: both contact and account steps present in wizard

## Edge Cases
- `onClose` called while unsaved data present: component does not automatically warn; consumer responsible for "unsaved changes" guard
- Email validation: `j@e` passes HTML5 email validation but not a real email — use stricter pattern (RFC 5322 basic)
- `prefillData` for fields not in current mode: ignored; not shown
