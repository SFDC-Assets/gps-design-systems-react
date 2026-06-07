# StatusBadge

## Overview
A semantic status label using a controlled government vocabulary mapped to USWDS color tokens. Used everywhere a benefit, application, case, or job posting has a lifecycle state. All 6 reference gov sites and all 6 international design systems use some form of this component. The controlled vocabulary and semantic color mapping are what make this distinct from a generic `Tag` or `Badge`.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `status` | `GovStatus` (see vocab below) | Yes | — | The status value |
| `size` | `'sm' \| 'md'` | No | `'md'` | Text and padding size |
| `className` | `string` | No | — | Additional CSS classes |

### GovStatus vocabulary (maps to USWDS color tokens)
```ts
// Green — positive/complete
'Active' | 'Approved' | 'Completed' | 'Verified' | 'Enrolled' | 'Certified'

// Yellow/Gold — in-progress/attention needed
'Pending' | 'In Review' | 'Submitted' | 'Processing' | 'In Progress' | 'Awaiting Review'

// Blue — scheduled/referred
'Referred' | 'Scheduled' | 'Assigned' | 'Forwarded'

// Gray — inactive/neutral
'Closed' | 'Expired' | 'Withdrawn' | 'Cancelled' | 'Archived'

// Gray outline — not yet submitted
'Draft'

// Red — negative/action required
'Denied' | 'Not Selected' | 'Rejected' | 'Error' | 'Suspended' | 'Revoked'
```

## Behavior Specifications

### Rendering
- Inline pill/badge element: colored background + contrasting text + rounded corners
- Text is the `status` string value directly (no transformation)
- Always includes a visually-hidden "Status:" prefix for screen readers
- `sm` size: smaller padding and font size; `md` is standard USWDS tag size

### Interactions
- None — display only. Not clickable, not interactive.

### States
- One visual state per status group (green, yellow, blue, gray, gray-outline, red)
- All states are always visible (no hover/focus state since not interactive)

### Accessibility
- Rendered as `<span>` (inline, non-interactive)
- Contains: `<span class="usa-sr-only">Status: </span>` + status text
- So screen reader announces: "Status: In Review" not just "In Review"
- Color alone does not convey meaning — status text is always visible
- Must meet 4.5:1 contrast ratio on each background variant

### USWDS Conventions
- Root: `usa-tag` with status-specific modifiers
- Green: `usa-tag--status-success`
- Yellow: `usa-tag--status-warning`
- Blue: `usa-tag--status-info`
- Gray: `usa-tag--status-inactive`
- Gray outline: `usa-tag--status-draft` (border + no fill)
- Red: `usa-tag--status-error`
- Tokens map to `$theme-color-success`, `$theme-color-warning`, etc.

## Test Scenarios (Given/When/Then)

**Scenario: Green status — Active**
- Given: `<StatusBadge status="Active" />`
- When: rendered
- Then: green background; "Active" text visible; `usa-tag--status-success` class

**Scenario: Yellow status — In Review**
- Given: `<StatusBadge status="In Review" />`
- When: rendered
- Then: yellow/gold background; "In Review" text; `usa-tag--status-warning` class

**Scenario: Red status — Denied**
- Given: `<StatusBadge status="Denied" />`
- When: rendered
- Then: red background; "Denied" text; `usa-tag--status-error` class

**Scenario: Gray outline — Draft**
- Given: `<StatusBadge status="Draft" />`
- When: rendered
- Then: no fill; gray border; "Draft" text; `usa-tag--status-draft` class

**Scenario: Screen reader announces "Status:" prefix**
- Given: `<StatusBadge status="Pending" />`
- When: accessibility tree read
- Then: announced as "Status: Pending"

**Scenario: sm size**
- Given: `size="sm"`
- When: rendered
- Then: smaller padding/font-size class applied vs md

**Scenario: No interactive behavior**
- Given: StatusBadge rendered
- When: tab key pressed
- Then: element not focusable; not in tab order

**Scenario: Color contrast — all variants**
- Given: each status group variant rendered
- When: contrast ratio checked
- Then: all foreground/background pairs meet ≥ 4.5:1

**Scenario: Not interactive even when inside a link**
- Given: StatusBadge inside an `<a>` element (ServiceListItem pattern)
- When: rendered
- Then: badge is non-interactive; link handles the interaction; badge text is included in link's accessible name

## Edge Cases
- Unknown status string not in vocab: renders with default gray styling and logs a console.warn in development
- Status text longer than typical (e.g. "Awaiting Review"): badge expands horizontally; does not truncate
