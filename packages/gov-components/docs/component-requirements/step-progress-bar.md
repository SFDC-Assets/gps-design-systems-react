# StepProgressBar

> **Previously named:** `SegmentedProgressBar`. Renamed to avoid confusion with `SegmentedControl` (a user-input toggle). `StepProgressBar` is display-only; `SegmentedControl` is interactive.

## Overview
A slim horizontal progress bar divided into equal segments representing steps in a multi-step form flow. Lighter-weight than the USWDS `StepIndicator` (which shows labeled step circles) — this bar is used when space is constrained or when the flow is deeply nested within a larger process. Sources: VA.gov (documented as distinct from StepIndicator), DMV multi-step appointment flows.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `totalSteps` | `number` | Yes | — | Total number of steps in the flow |
| `currentStep` | `number` | Yes | — | Current step (1-indexed) |
| `label` | `string` | No | `'Step {current} of {total}'` | Accessible label text (auto-generated if not provided) |
| `showLabel` | `boolean` | No | `true` | Whether to render visible label text |
| `stepLabels` | `string[]` | No | — | Optional labels per segment (shown in tooltip or as visually-hidden text) |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- A horizontal bar divided into `totalSteps` equal-width segments
- Segments 1 through `currentStep` are filled (primary color); remaining are empty (light gray)
- Optional visible label below or above the bar: "Step 2 of 5"
- `currentStep` segment optionally highlighted differently (e.g. slightly brighter or with a right-edge indicator)
- Height: 8px (slim); no step labels on the bar itself

### Interactions
- Not interactive — display only
- No click-to-navigate (consumer can add navigation buttons separately)

### States
- **Step 1 of N**: first segment filled; rest empty
- **Middle step**: first N segments filled; rest empty
- **Final step**: all segments filled
- **Complete** (currentStep > totalSteps): all segments filled; same as final step

### Accessibility
- Root: `<div role="progressbar" aria-valuemin="1" aria-valuemax="{totalSteps}" aria-valuenow="{currentStep}" aria-label="{label}">`
- If `showLabel={true}`: visible text `"Step {currentStep} of {totalSteps}"` is also the accessible label
- If `showLabel={false}`: `aria-label` is still set to the generated or provided label
- `stepLabels` if provided: rendered as `<span class="usa-sr-only">` inside each segment so screen readers can read segment names
- WCAG 1.4.1: filled vs empty segments distinguished by more than color (e.g. border or pattern on empty segments)

### USWDS Conventions
- Root: `usa-step-progress`
- Bar container: `usa-step-progress__bar`
- Segment: `usa-step-progress__segment`
- Filled segment: `usa-step-progress__segment--filled`
- Current segment: `usa-step-progress__segment--current`
- Label: `usa-step-progress__label`

## Test Scenarios (Given/When/Then)

**Scenario: Correct segment count**
- Given: `totalSteps={5}`, `currentStep={2}`
- When: rendered
- Then: 5 segment elements in DOM; 2 have filled class; 3 do not

**Scenario: Step 1 of 5 — one segment filled**
- Given: `currentStep={1}`, `totalSteps={5}`
- When: rendered
- Then: exactly 1 filled segment; 4 empty

**Scenario: All segments filled on final step**
- Given: `currentStep={5}`, `totalSteps={5}`
- When: rendered
- Then: all 5 segments filled

**Scenario: progressbar role and ARIA values**
- Given: `totalSteps={4}`, `currentStep={3}`
- When: accessibility tree inspected
- Then: `role="progressbar"`, `aria-valuenow="3"`, `aria-valuemin="1"`, `aria-valuemax="4"`

**Scenario: Auto-generated label**
- Given: no `label` prop; `currentStep={2}`, `totalSteps={5}`
- When: rendered
- Then: `aria-label="Step 2 of 5"` on progressbar element; visible label if `showLabel={true}`

**Scenario: Custom label**
- Given: `label="Question 3 of 6"`
- When: rendered
- Then: `aria-label="Question 3 of 6"`; visible text shows the custom label

**Scenario: showLabel={false} hides visible text but keeps aria-label**
- Given: `showLabel={false}`
- When: rendered
- Then: no visible text; `aria-label` still present on progressbar

**Scenario: stepLabels rendered as sr-only**
- Given: `stepLabels={['Personal info', 'Address', 'Review']}`; `totalSteps={3}`; `currentStep={1}`
- When: accessibility tree inspected
- Then: first segment contains sr-only text "Personal info"

## Edge Cases
- `currentStep` > `totalSteps`: treat as complete (all segments filled); no crash
- `currentStep` < 1: treat as step 1 (1 segment filled)
- `totalSteps` = 1: single segment bar, always fully filled — valid but unusual; render correctly
- `stepLabels` length !== `totalSteps`: render without stepLabels (log console.warn in dev)
