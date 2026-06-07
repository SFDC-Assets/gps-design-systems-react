# ErrorSummary

## Overview
A page-top aggregate list of all form validation errors, rendered above the form when submission is attempted. Each error is a link that jumps focus to the specific errored field. Required on any multi-field form to meet WCAG 2.1 AA success criterion 3.3.1 (Error Identification). Sources: GOV.UK Design System (canonical implementation), Canada GC Design System, Netherlands NL. USWDS provides inline field errors but has no page-level error summary component.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `errors` | `FormError[]` | Yes | — | List of errors to display |
| `heading` | `string` | No | `'There is a problem'` | Heading above error list |
| `headingLevel` | `2 \| 3` | No | `2` | Heading element level |
| `focusOnMount` | `boolean` | No | `true` | Auto-focus the summary heading on mount |
| `className` | `string` | No | — | Additional CSS classes |

### FormError type
```ts
{
  id: string;       // ID of the field with the error (for anchor link)
  message: string;  // Error message text (same as inline field error)
}
```

## Behavior Specifications

### Rendering
- Renders nothing when `errors` is empty
- Red-bordered box with heading "There is a problem" (or custom)
- Ordered list of error messages; each is an `<a href="#[id]">` link
- Error messages match exactly the inline field error messages (same text, not paraphrased)

### Interactions
- Clicking an error link: focuses the errored input field (or its label if input is not focusable)
- If the field is inside a collapsed accordion or hidden section: the parent section is expanded and the field focused
- Component mounts after failed form submission; if `focusOnMount={true}`, focus moves to the summary heading immediately

### States
- **Empty (no errors)**: renders null
- **Populated**: visible error list above form
- **After correction**: consumer removes resolved errors from `errors` array; summary updates or disappears when array is empty

### Accessibility
- Root: `<div role="alert" aria-labelledby="error-summary-heading">` — `role="alert"` causes screen readers to announce the summary immediately when it mounts
- Heading: `<h2 id="error-summary-heading">There is a problem</h2>` (or custom heading level)
- Error list: `<ul>` (not `<ol>` — order is not meaningful semantically)
- Each item: `<li><a href="#field-id">Error message</a></li>`
- The summary heading receives programmatic focus on mount (`tabIndex={-1}`, `focus()`)
- WCAG 3.3.1: error messages describe the error in text
- WCAG 2.4.1: focus moves to error summary so keyboard users are informed immediately
- Error messages must not be only color-coded — they are text

### USWDS Conventions
- Root: `usa-alert usa-alert--error` wrapping a custom `usa-error-summary` inner div
- Heading: `usa-alert__heading`
- List: `usa-list`
- Links: `usa-link`
- Red left border consistent with `usa-alert--error` treatment

## Test Scenarios (Given/When/Then)

**Scenario: Empty errors — renders nothing**
- Given: `errors={[]}`
- When: rendered
- Then: no element in DOM

**Scenario: Renders error list**
- Given: two errors: `[{id:'email', message:'Enter an email address'}, {id:'dob', message:'Enter a date of birth'}]`
- When: rendered
- Then: heading "There is a problem" + two links visible

**Scenario: Error links point to field IDs**
- Given: error `{id:'email', message:'Enter an email address'}`
- When: rendered
- Then: link href is `#email`

**Scenario: Focus moves to summary on mount**
- Given: `focusOnMount={true}` (default); ErrorSummary mounts after failed submission
- When: component mounts
- Then: heading element receives focus; screen reader announces summary

**Scenario: Clicking error link focuses field**
- Given: error link for field with id="email"
- When: user clicks the link
- Then: input with id="email" receives focus; page scrolls to it

**Scenario: role="alert" triggers screen reader announcement**
- Given: ErrorSummary mounts dynamically after form submit
- When: accessibility tree updated
- Then: `role="alert"` causes immediate screen reader announcement of summary content

**Scenario: Custom heading**
- Given: `heading="Fix these issues before continuing"`
- When: rendered
- Then: custom heading text used; heading level as configured

**Scenario: Removing an error updates the list**
- Given: two errors rendered; consumer removes one
- When: `errors` prop updated to single item
- Then: only one error link visible; heading still present

**Scenario: All errors resolved — summary disappears**
- Given: ErrorSummary visible with two errors
- When: consumer sets `errors={[]}`
- Then: component renders null; no element in DOM

## Edge Cases
- Error `id` pointing to a non-existent field: link still renders; clicking does nothing (no crash)
- Same error `id` appearing multiple times in array: renders as separate links — consumer should deduplicate
- `focusOnMount={false}`: component renders without auto-focus; consumer manages focus (e.g. for non-submit interactions)
- Very long error messages: wrap within list item without breaking layout
