# SaveInProgressNotice

## Overview
An autosave confirmation notice displayed within a multi-step form whenever the user's in-progress data is saved. Reassures users that their work is not lost if they leave the form and return later. Also provides a "Continue saved application" entry point for returning users. Sources: VA.gov (documented component), USAJOBS (application drafts), CA DMV (MyDMV sessions).

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `status` | `'saving' \| 'saved' \| 'error'` | Yes | — | Current save state |
| `lastSavedAt` | `Date \| string` | No | — | Timestamp of last successful save |
| `referenceId` | `string` | No | — | Application/session reference number shown to user |
| `expiresAt` | `Date \| string` | No | — | When the saved data expires (optional expiry notice) |
| `onFinishLater` | `() => void` | No | — | Callback for "Finish this later" action |
| `finishLaterLabel` | `string` | No | `'Finish this later'` | Label for the finish later button |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- **Saving**: slim bar with spinner icon + "Saving..." text
- **Saved**: slim success bar with check icon + "Application saved [timestamp]" + optional reference ID
- **Error**: slim error bar with error icon + "We couldn't save your progress. Try again." + retry affordance
- `expiresAt` if provided: muted secondary line "Your progress will be saved until [date]"
- `referenceId` if provided: "Your application ID: [id]" below save confirmation
- `onFinishLater` button: `<button>` styled as an unstyled/secondary link rendered below the notice

### Interactions
- No user interaction required for saving/saved states (purely informational)
- Error state: user can retry manually (trigger via parent form or `onRetry` callback)
- "Finish this later" button: fires `onFinishLater` callback; consumer handles navigation away

### States
- **Saving**: animated spinner; "Saving..." text
- **Saved**: green success styling; timestamp; optional reference ID
- **Error**: red error styling; error message; retry option

### Accessibility
- Root: `<div aria-live="polite" aria-atomic="true">` — so screen readers announce when save status changes
- `status="saving"`: text "Saving your application..." announced
- `status="saved"`: "Application saved at [time]" announced
- `status="error"`: `aria-live="assertive"` (elevated) — save failure requires immediate attention
- Check/error icons: `aria-hidden="true"` — status communicated by text
- `referenceId`: `aria-describedby` on the "Continue" form submit button if present in same form
- WCAG 2.1 AA: notice visible at all form scroll positions; not hidden behind fixed headers

### USWDS Conventions
- Root: `usa-save-notice`
- Saved state: `usa-save-notice--saved` (uses `usa-alert--success usa-alert--slim`)
- Saving state: `usa-save-notice--saving`
- Error state: `usa-save-notice--error` (uses `usa-alert--error usa-alert--slim`)
- Timestamp: `usa-save-notice__timestamp`
- Finish later button: `usa-button--unstyled usa-save-notice__finish-later`

## Test Scenarios (Given/When/Then)

**Scenario: Saving state shows spinner**
- Given: `status="saving"`
- When: rendered
- Then: spinner visible; "Saving..." text present; no timestamp

**Scenario: Saved state shows timestamp**
- Given: `status="saved"`, `lastSavedAt=new Date('2025-06-16T14:30:00')`
- When: rendered
- Then: "saved" success styling; formatted timestamp visible (e.g. "June 16, 2025 at 2:30 p.m.")

**Scenario: Reference ID shown when provided**
- Given: `status="saved"`, `referenceId="APP-2025-00123"`
- When: rendered
- Then: "Your application ID: APP-2025-00123" visible below save timestamp

**Scenario: Error state**
- Given: `status="error"`
- When: rendered
- Then: error styling; "We couldn't save your progress" message; `aria-live="assertive"`

**Scenario: Expiry notice shown**
- Given: `expiresAt="2025-07-16"`
- When: rendered
- Then: "Your progress will be saved until July 16, 2025" rendered in muted text

**Scenario: "Finish this later" button calls callback**
- Given: `onFinishLater` spy; `status="saved"`
- When: user clicks "Finish this later"
- Then: `onFinishLater` called once

**Scenario: aria-live="polite" for saved status**
- Given: status changes from 'saving' to 'saved'
- When: DOM updates
- Then: screen reader announces "Application saved at [time]" via polite live region

**Scenario: aria-live="assertive" for error status**
- Given: status changes to 'error'
- When: DOM updates
- Then: `aria-live="assertive"` causes immediate announcement

**Scenario: Icons aria-hidden**
- Given: any status
- When: accessibility tree inspected
- Then: status icon has `aria-hidden="true"`

## Edge Cases
- `lastSavedAt` as string: must be parseable by `new Date()`; invalid date string → omit timestamp (no crash)
- Rapid status changes (saving → saved → saving): each change triggers live region announcement; debounce to avoid spam (100ms)
- `expiresAt` in the past: still renders the expiry notice as-is (consumer responsible for removing or handling expired sessions)
