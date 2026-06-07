# ApplicationStatusTimeline

## Overview
An ordered timeline showing the workflow states of a government application or case, with the current position highlighted and future states shown as pending. Used for claim tracking (VA), job application tracking (USAJOBS), permit tracking (DMV), and benefit application progress. Distinct from `StepIndicator` (which guides active form-filling) — this shows historical and future workflow states of a submitted record. Sources: USAJOBS, VA.gov, CA DMV.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `steps` | `TimelineStep[]` | Yes | — | Ordered workflow states |
| `currentStepId` | `string` | Yes | — | ID of the current/active step |
| `orientation` | `'vertical' \| 'horizontal'` | No | `'vertical'` | Layout direction |
| `showDates` | `boolean` | No | `true` | Whether to show dates/timestamps per step |
| `className` | `string` | No | — | Additional CSS classes |

### TimelineStep type
```ts
{
  id: string;
  label: string;                  // Step name (e.g. "Application Received")
  description?: string;           // Optional detail text
  date?: Date | string;           // When this step occurred/will occur
  status: 'completed' | 'current' | 'pending';
  statusLabel?: string;           // Override status label for screen readers
}
```

## Behavior Specifications

### Rendering
- Vertical (default): ordered list with connector lines between steps; current step prominently styled
- Horizontal: same steps rendered in a horizontal track (used in compact header banners)
- Each step: status icon (check=completed, arrow/highlight=current, circle=pending) + label + optional date + optional description
- Completed steps: muted/green with checkmark
- Current step: highlighted, bold label, primary color
- Pending steps: gray, future-tense label
- Connector line between steps: solid for completed segments; dashed for pending

### Interactions
- None — display only; not navigable
- Description text may contain links (e.g. "Upload documents" link on a pending step)

### States
- **All pending**: only first step active — unusual; renders correctly
- **Mid-flow**: some completed, one current, some pending — typical state
- **All completed**: all steps with checkmarks; last step is current
- **Error step**: step with `status='current'` may also carry an error indicator if `statusBadge="Error"` provided

### Accessibility
- Root: `<ol>` — ordered list (order is meaningful)
- Each step: `<li>` with `aria-current="step"` on the current step's `<li>`
- Status icons: `aria-hidden="true"` — status communicated by label + `aria-current`
- Completed step: visually-hidden text "(completed)" appended to label
- Pending step: visually-hidden text "(not yet started)" appended to label
- Date values: `<time datetime="ISO-8601">` elements
- Screen reader reading: "Application Received, completed, June 1 2025. Under Review, current step. Decision, not yet started."
- WCAG 1.4.1: completed vs pending distinguished by more than color — icon shape difference required

### USWDS Conventions
- Root: `usa-process-list` as base with `usa-timeline` modifier
- Step `<li>`: `usa-timeline__step`
- Status modifiers: `usa-timeline__step--completed`, `usa-timeline__step--current`, `usa-timeline__step--pending`
- Connector: CSS `::before` pseudo-element on each `<li>` (vertical line)
- Icons: `usa-icon` sprite (check-circle, arrow-right, radio-button-unchecked)

## Test Scenarios (Given/When/Then)

**Scenario: Current step has aria-current**
- Given: step with `id="review"` is `currentStepId`
- When: rendered
- Then: that `<li>` has `aria-current="step"`

**Scenario: Completed steps show checkmarks**
- Given: two steps with `status="completed"`
- When: rendered
- Then: both show checkmark icon and completed CSS class

**Scenario: Pending steps are gray**
- Given: two steps with `status="pending"`
- When: rendered
- Then: both have pending CSS class and muted gray styling

**Scenario: Dates render with time elements**
- Given: step with `date="2025-06-01"`
- When: rendered
- Then: `<time datetime="2025-06-01">June 1, 2025</time>` in DOM

**Scenario: Screen reader reads completed status**
- Given: step `label="Submitted"`, `status="completed"`
- When: accessibility tree read
- Then: announces "Submitted, completed"

**Scenario: Screen reader reads pending status**
- Given: step `label="Decision"`, `status="pending"`
- When: accessibility tree read
- Then: announces "Decision, not yet started"

**Scenario: showDates={false} hides dates**
- Given: `showDates={false}`; steps with dates provided
- When: rendered
- Then: no date text in DOM

**Scenario: Description text visible on current step**
- Given: current step has `description="Your application is being reviewed. Typical processing time is 30 days."`
- When: rendered
- Then: description visible below step label

**Scenario: Ordered list structure**
- Given: any ApplicationStatusTimeline
- When: DOM inspected
- Then: root element is `<ol>` (not `<ul>`) — order is semantically meaningful

**Scenario: Horizontal orientation**
- Given: `orientation="horizontal"`
- When: rendered
- Then: steps laid out in horizontal row; connector lines are horizontal

## Edge Cases
- `currentStepId` not found in `steps`: no step marked as current; all render as-is; log console.warn
- All steps `status="completed"`: valid terminal state; all show checkmarks
- Step `date` in the future (for pending steps): renders date with "(expected)" prefix or similar
- Very long step labels: wrap within step container; do not overflow connector line
