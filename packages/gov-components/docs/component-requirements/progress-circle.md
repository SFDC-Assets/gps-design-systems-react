# ProgressCircle

## Overview
A circular progress indicator showing completion percentage or indeterminate loading state. An alternative to the linear `ProgressBar` or `StepProgressBar` — used where space is constrained or a circular visual is preferred (e.g., profile completion, upload progress, dashboard metric rings). Sources: Netherlands NL Design System `progress-circle`, UAE Design System. Used on dashboards and profile pages in authenticated portals.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `value` | `number` | No | — | Current progress value (0–100); omit for indeterminate |
| `max` | `number` | No | `100` | Maximum value for percentage calculation |
| `label` | `string` | Yes | — | Accessible description of what is being tracked |
| `showValue` | `boolean` | No | `true` | Display percentage/value text inside the circle |
| `valueFormat` | `(value: number, max: number) => string` | No | — | Custom value formatter; default: `"{value}%"` |
| `size` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Circle diameter |
| `color` | `'default' \| 'success' \| 'warning' \| 'error'` | No | `'default'` | Track fill color |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- SVG circle with a stroke-dashoffset animation tracking `value / max * 100%`
- Gray background track circle; colored progress arc on top
- Optional center text: percentage or custom formatted value
- `value` omitted → indeterminate spinning animation
- Size: sm=40px, md=64px, lg=96px diameter

### Inputs
- `value` between 0 and `max`; values outside range clamped (0 floor, max ceiling)
- `value` undefined → indeterminate mode; spinning animation

### Events
- None — display only

### Expected Reactions
- `value` changes → arc animates to new position (CSS transition)
- `value=0` → empty arc; center shows "0%"
- `value=max` → full arc; color shifts to success if `color` not overridden

### Validation
- `value` < 0: clamped to 0
- `value` > `max`: clamped to `max`
- `max` ≤ 0: log console.warn; renders as indeterminate

### Accessibility
- Root: `<div role="progressbar" aria-valuemin="0" aria-valuemax="{max}" aria-valuenow="{value}" aria-label="{label}">`
- Indeterminate: `aria-valuemin`/`aria-valuemax`/`aria-valuenow` omitted; `aria-label` still required
- Center text: `aria-hidden="true"` (redundant with aria-valuenow; screen reader reads the progressbar role)
- WCAG 2.3.1: indeterminate animation does not flash > 3Hz
- WCAG 2.2.2: `prefers-reduced-motion` — pause spinning animation; show static partial arc

### USWDS Conventions
- Root: `usa-progress-circle`
- SVG: `usa-progress-circle__svg`
- Track: `usa-progress-circle__track`
- Progress arc: `usa-progress-circle__arc`
- Center text: `usa-progress-circle__value` (`aria-hidden="true"`)
- Size modifiers: `usa-progress-circle--sm`, `usa-progress-circle--lg`

## Test Scenarios (Given/When/Then)

**Scenario: 50% progress**
- Given: `value={50}`, `max={100}`, `label="Profile completion"`
- When: rendered
- Then: arc fills 50% of circle; center shows "50%"; `aria-valuenow="50"`

**Scenario: 0% renders empty arc**
- Given: `value={0}`
- When: rendered
- Then: no fill on progress arc; "0%" in center; `aria-valuenow="0"`

**Scenario: 100% renders full arc**
- Given: `value={100}`
- When: rendered
- Then: arc completes full circle; "100%" in center

**Scenario: Indeterminate mode**
- Given: `value` prop not provided
- When: rendered
- Then: spinning animation; no `aria-valuenow`; `aria-label` still present

**Scenario: Custom valueFormat**
- Given: `value={3}`, `max={10}`, `valueFormat={(v,m) => \`${v}/${m}\`}`
- When: rendered
- Then: center shows "3/10" instead of percentage

**Scenario: progressbar role and aria-valuenow**
- Given: `value={75}`, `label="Upload progress"`
- When: accessibility tree inspected
- Then: `role="progressbar"`, `aria-valuenow="75"`, `aria-label="Upload progress"`

**Scenario: Reduced motion stops spinning**
- Given: indeterminate mode; `prefers-reduced-motion: reduce` media query active
- When: rendered
- Then: spinning animation paused; static partial arc shown

**Scenario: Color success variant**
- Given: `color="success"`
- When: rendered
- Then: arc uses green color token

## Edge Cases
- `value={110}` with `max={100}`: clamped to 100; "100%" shown
- `value={-5}`: clamped to 0; "0%" shown
- `size="lg"` inside a small container: respects container constraints via CSS `max-width: 100%`
