# PageFeedback

## Overview
A lightweight, unobtrusive page-usefulness rating widget typically placed at the bottom of content pages. Asks users whether the page was helpful and optionally collects brief follow-up text. Sources: CA DMV (thumbs up/down), VA.gov (3-question survey link), Utah.gov. Applicable to all content and guidance pages across the 11 gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `question` | `string` | No | `'Was this page helpful?'` | Primary rating question |
| `type` | `'binary' \| 'scale'` | No | `'binary'` | binary=thumbs up/down; scale=1–5 stars or buttons |
| `onRate` | `(rating: string \| number) => void` | Yes | — | Called when user submits a rating |
| `followUpQuestion` | `string` | No | — | Optional text follow-up shown after rating (e.g. "Tell us more") |
| `followUpMaxLength` | `number` | No | `250` | Character limit for follow-up text |
| `onFollowUp` | `(text: string) => void` | No | — | Called when follow-up text submitted |
| `thankYouMessage` | `string` | No | `'Thank you for your feedback.'` | Shown after submission |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Compact section: question text + rating control (two thumbs buttons for binary; 1–5 button group for scale)
- After rating: question + controls replaced by `followUpQuestion` input (if configured) or `thankYouMessage`
- After follow-up submitted or skipped: `thankYouMessage` shown; widget collapses to single line

### Interactions
- Binary: thumbs up = 'yes', thumbs down = 'no'; click fires `onRate`
- Scale: 1–5 click fires `onRate(number)`
- Follow-up: text area + "Submit" + "Skip" buttons; submit fires `onFollowUp(text)` + shows thank you; skip goes directly to thank you
- Once rated, rating cannot be changed (no re-rating)

### States
- **Initial**: question + rating controls
- **After rating (with follow-up)**: follow-up question + textarea + Submit/Skip
- **Completed**: thank you message only; no controls

### Accessibility
- Rating buttons: `role="group"` + `aria-label="{question}"` wrapping the button group
- Thumbs up: `aria-label="Yes, this page was helpful"`; Thumbs down: `aria-label="No, this page was not helpful"`
- Scale buttons: each `aria-label="{n} out of 5 stars"` or equivalent
- After rating: focus moves to follow-up textarea or thank you message
- Follow-up textarea: `aria-label="{followUpQuestion}"`; `aria-describedby` for character count
- Thank you message: `aria-live="polite"` region so screen readers announce it
- WCAG 2.1 AA: buttons meet 44×44px touch target; visible labels

### USWDS Conventions
- Root: `usa-page-feedback`
- Question: `usa-page-feedback__question`
- Binary buttons: `usa-button-group` with thumb icons
- Thank you: `usa-page-feedback__confirmation usa-alert usa-alert--success usa-alert--slim`

## Test Scenarios (Given/When/Then)

**Scenario: Default binary render**
- Given: `<PageFeedback onRate={spy} />`
- When: rendered
- Then: "Was this page helpful?" text; thumbs up and thumbs down buttons visible

**Scenario: Thumbs up fires onRate**
- Given: `onRate` spy
- When: user clicks thumbs up
- Then: `onRate('yes')` called

**Scenario: After rating — thank you shown (no follow-up)**
- Given: no `followUpQuestion`
- When: user clicks thumbs up
- Then: rating controls replaced by "Thank you for your feedback."

**Scenario: Follow-up shown after rating**
- Given: `followUpQuestion="What could we improve?"` configured
- When: user rates
- Then: follow-up textarea with "What could we improve?" appears

**Scenario: Follow-up submit fires onFollowUp**
- Given: `onFollowUp` spy; user typed follow-up text
- When: user clicks "Submit"
- Then: `onFollowUp(text)` called; thank you message shown

**Scenario: Skip goes to thank you**
- Given: follow-up question shown
- When: user clicks "Skip"
- Then: thank you message shown; `onFollowUp` not called

**Scenario: Cannot re-rate**
- Given: user has already rated
- When: user tries to click the rating buttons again
- Then: no re-rating possible; buttons no longer rendered

**Scenario: Thank you announced to screen reader**
- Given: `aria-live="polite"` on thank you region
- When: thank you message appears
- Then: "Thank you for your feedback." announced via polite live region

**Scenario: Character count on follow-up**
- Given: `followUpMaxLength={250}` (default); user types 100 characters
- When: rendering
- Then: character count shows "150 characters remaining"

## Edge Cases
- `type="scale"` with 5 buttons: each labeled "1 of 5" through "5 of 5" or "1 star" through "5 stars"
- Follow-up text exceeds `followUpMaxLength`: Submit button disabled; character count shows negative remaining
- `onFollowUp` not provided but `followUpQuestion` is: show follow-up but Submit fires no callback (still shows thank you)
