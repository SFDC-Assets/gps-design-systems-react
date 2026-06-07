# ServiceFinderWizard

## Overview
A multi-step question-and-answer wizard that routes citizens to the most relevant service or benefit based on their eligibility answers. Each step asks a question; the answer determines the next question or final results. Used where the service catalog is large and self-navigation is difficult. Sources: NY.gov Service Finder Tool, VA.gov eligibility screening questions pattern, Utah.gov persona routing. Applicable to Access Benefits, Constituent Self-Service, and Justice Portal sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `steps` | `WizardStep[]` | Yes | — | Ordered step definitions |
| `onComplete` | `(answers: WizardAnswers) => void` | Yes | — | Called when user reaches a terminal step |
| `onStepChange` | `(stepId: string, answers: WizardAnswers) => void` | No | — | Called on each step transition |
| `heading` | `string` | No | `'Find the right service'` | Wizard heading |
| `showProgress` | `boolean` | No | `true` | Show step progress indicator |
| `className` | `string` | No | — | Additional CSS classes |

### WizardStep type
```ts
{
  id: string;
  question: string;
  hint?: string;
  type: 'single' | 'multi' | 'yesno';     // Answer type
  options: WizardOption[];
  required?: boolean;                        // Default true
}

type WizardOption = {
  value: string;
  label: string;
  description?: string;
  nextStepId?: string;          // Jump to this step; if omitted, go to next in array
  terminal?: boolean;           // This answer ends the wizard; onComplete fires
  terminalHref?: string;        // Direct navigation on terminal answer
}

type WizardAnswers = Record<string, string | string[]>
```

## Behavior Specifications

### Rendering
- Heading + optional progress indicator (`StepProgressBar`) + current question + answer options
- One step visible at a time
- `yesno` type: two buttons ("Yes" / "No")
- `single` type: radio button group
- `multi` type: checkbox group + "Continue" button
- Back button (hidden on first step) — returns to previous step, preserving previous answers

### Inputs
- User selects an answer option
- For `single`/`yesno`: selection immediately advances (no "Continue" button needed)
- For `multi`: "Continue" button required to advance

### Events
- **`onStepChange`** `(stepId, answers)`: fires when step transitions (forward or backward)
- **`onComplete`** `(answers)`: fires when user reaches a terminal step or exhausts all steps

### Expected Reactions
- Single/YesNo answer selected → `onStepChange` fired → next step shown per `nextStepId` or array order
- Terminal option selected → `onComplete(answers)` fired; if `terminalHref` present, navigate there
- Back button clicked → previous step shown; previous answer pre-selected
- All steps answered with no terminal option → `onComplete` fires after last step

### Validation
- `required={true}` (default) + no selection + "Continue" pressed: show inline error "Please select an answer"
- Empty `options` array on a step: log console.warn; render step as non-answerable with a "Continue" button that skips

### Accessibility
- Root: `<section aria-label="{heading}">`
- Current question: `<h2>` or heading level matching page context (configurable)
- `single` type: `<fieldset>` + `<legend>` = question text + radio inputs
- `multi` type: `<fieldset>` + `<legend>` = question text + checkboxes
- `yesno` type: `<div role="group" aria-labelledby="question-id">` + two `<button>` elements
- Progress: `StepProgressBar` with correct `totalSteps` and `currentStep`
- On step change: focus moves to the new question heading
- Back button: `aria-label="Back to [previous step question]"` or generic "Back"
- WCAG 3.3.1: validation errors describe what to select

### USWDS Conventions
- Root: `usa-service-finder`
- Question heading: `usa-service-finder__question`
- Options: `usa-fieldset` + `usa-radio` or `usa-checkbox`
- YesNo buttons: `usa-button-group`
- Back button: `usa-button--outline`
- Continue button: `usa-button`

## Test Scenarios (Given/When/Then)

**Scenario: First step renders**
- Given: wizard with 3 steps; first step has `type="single"`, 3 options
- When: rendered
- Then: first question visible; 3 radio options; no Back button

**Scenario: Single selection advances**
- Given: first step with `type="single"`; `onStepChange` spy
- When: user selects option
- Then: second step shown; `onStepChange` fired with step ID and answer

**Scenario: YesNo buttons present**
- Given: step with `type="yesno"`
- When: rendered
- Then: "Yes" and "No" buttons visible; no radio inputs

**Scenario: Multi select requires Continue**
- Given: step with `type="multi"`
- When: user checks options but does not click Continue
- Then: step does not advance

**Scenario: Terminal option fires onComplete**
- Given: option with `terminal={true}`; `onComplete` spy
- When: user selects terminal option
- Then: `onComplete(answers)` called with all accumulated answers

**Scenario: Back button restores previous answer**
- Given: user on step 2 with step 1 answer saved
- When: user clicks Back
- Then: step 1 shown; previous answer pre-selected

**Scenario: Required validation**
- Given: step with `required={true}` (default); multi type; user clicks Continue without selecting
- When: Continue clicked
- Then: error message "Please select an answer" shown; no step advance

**Scenario: Progress shows correct position**
- Given: 4-step wizard; user on step 2
- When: rendered
- Then: `StepProgressBar` shows step 2 of 4

**Scenario: Focus moves on step change**
- Given: step transitions from step 1 to step 2
- When: step changes
- Then: focus moves to new question heading

**Scenario: nextStepId jumps to non-sequential step**
- Given: option with `nextStepId="step-4"` (skipping step 3)
- When: user selects that option
- Then: step 4 shown; step 3 skipped

## Edge Cases
- `nextStepId` points to non-existent step: log console.warn; advance to next step in array
- All options on a step have `terminal={true}`: first selection ends wizard
- User navigates back past first step: Back button not shown on step 1; no action
- Wizard with single step: no Back button; no progress; onComplete fires on first answer
