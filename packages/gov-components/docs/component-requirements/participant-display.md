# ParticipantDisplay

## Overview
A structured table or list displaying the participants in a case, complaint, or legal proceeding — showing each participant's role (complainant, respondent, witness, representative) and their identifying information. Replaces the `displayCaseParticipants` and `displayComplaintParticipants` LWCs from the GOV_IDO_AI_TEST org. Applicable to the Justice Portal, Constituent Self-Service (complaint management), and Service Provider Portal sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `participants` | `Participant[]` | Yes | — | List of participants |
| `heading` | `string` | No | `'Participants'` | Section heading |
| `headingLevel` | `2 \| 3 \| 4` | No | `3` | Heading element level |
| `layout` | `'table' \| 'list'` | No | `'table'` | Render as table or definition list |
| `showActions` | `boolean` | No | `false` | Show edit/remove action buttons per participant |
| `onEdit` | `(participant: Participant) => void` | No | — | Called when edit button clicked |
| `onRemove` | `(participant: Participant) => void` | No | — | Called when remove button clicked |
| `emptyMessage` | `string` | No | `'No participants added.'` | Shown when list is empty |
| `className` | `string` | No | — | Additional CSS classes |

### Participant type
```ts
{
  id: string;
  role: string;                    // e.g. "Complainant", "Respondent", "Witness"
  name: string;
  organization?: string;
  contactInfo?: string;            // Phone or email (displayed per privacy rules)
  isRepresented?: boolean;         // Has legal representation
  representativeName?: string;
}
```

## Behavior Specifications

### Rendering
- **Table layout**: `<table>` with columns: Role | Name | Organization | Contact | Actions
- **List layout**: `<dl>` per participant with dt=role label and dd=participant details
- Omit columns/fields not present in any participant (e.g. no Organization column if no participant has one)
- `showActions={true}`: "Edit" and "Remove" buttons per row/item
- `emptyMessage`: shown when `participants` is empty

### Inputs
- `participants`: controlled; consumer manages list

### Events
- **`onEdit`** `(participant: Participant) => void`: fired when "Edit" clicked for a participant
- **`onRemove`** `(participant: Participant) => void`: fired when "Remove" clicked

### Expected Reactions
- "Edit" click → `onEdit(participant)` called; consumer opens edit form (e.g. IntakeFlyout)
- "Remove" click → `onRemove(participant)` called; consumer removes from list
- Empty `participants` → `emptyMessage` shown; no table/list

### Validation
- `participants` with duplicate `id`: renders all; id uniqueness is consumer's responsibility
- `contactInfo` displayed: consumer responsible for ensuring privacy (e.g. masking SSN, showing only partial phone)

### Accessibility
- Table layout: `<table>` with `<caption>` = heading; `<th scope="col">` for column headers; `<th scope="row">` for role in first column
- List layout: `<section aria-labelledby>` containing `<dl>` per participant
- Action buttons: `aria-label="Edit {participantName}"` / `aria-label="Remove {participantName}"` — includes name for context when multiple rows exist
- Empty state: non-table `<p>` with `emptyMessage`
- WCAG 1.3.1: table headers properly associated with data cells

### USWDS Conventions
- Root: `usa-participant-display`
- Table: `usa-table usa-table--borderless`
- Action buttons: `usa-button--unstyled usa-participant-display__action`
- Role column: `usa-participant-display__role`

## Test Scenarios (Given/When/Then)

**Scenario: Table renders with participants**
- Given: 2 participants with role, name, organization
- When: `layout="table"`
- Then: `<table>` with 2 data rows; Role, Name columns visible

**Scenario: Empty list shows message**
- Given: `participants=[]`
- When: rendered
- Then: "No participants added." visible; no table/list

**Scenario: Edit button fires onEdit**
- Given: `showActions={true}`; `onEdit` spy
- When: user clicks "Edit" for participant "Jane Smith"
- Then: `onEdit({id:'...', name:'Jane Smith', ...})` called

**Scenario: Remove button fires onRemove**
- Given: `showActions={true}`; `onRemove` spy
- When: user clicks "Remove" for participant
- Then: `onRemove(participant)` called

**Scenario: Action button labels include name**
- Given: participant `name="John Doe"`; `showActions={true}`
- When: accessibility tree inspected
- Then: edit button `aria-label="Edit John Doe"`; remove button "Remove John Doe"

**Scenario: Table caption = heading**
- Given: `heading="Case participants"`, `layout="table"`
- When: DOM inspected
- Then: `<caption>Case participants</caption>` inside table

**Scenario: List layout renders**
- Given: `layout="list"`
- When: rendered
- Then: `<dl>` per participant instead of table rows

**Scenario: No actions when showActions=false**
- Given: `showActions={false}` (default)
- When: rendered
- Then: no "Edit" or "Remove" buttons; read-only display

**Scenario: Optional fields omitted from table**
- Given: no participant has `organization`
- When: rendered
- Then: no "Organization" column in table

## Edge Cases
- `contactInfo` containing PII: render as-is; consumer responsible for masking
- Single participant: table renders with 1 row; not collapsed to list
- Very long `role` label: wraps in table cell; no overflow
