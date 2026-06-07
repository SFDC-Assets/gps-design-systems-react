# PrefillNotice

## Overview
A banner displayed above a pre-populated form section informing users that certain fields have been automatically filled from their profile or a government record. Builds trust and reduces data re-entry. Provides a link to update the source profile. Sources: VA.gov (documented component), USAJOBS (profile data populates application fields), CA DMV (MyDMV pre-fills registration details).

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `sourceLabel` | `string` | Yes | — | Name of the data source (e.g. "your VA.gov profile", "your Login.gov account") |
| `updateHref` | `string` | No | — | Link to update the source profile |
| `updateLabel` | `string` | No | `'Update your [sourceLabel]'` | Text for the update link |
| `fieldsLabel` | `string` | No | — | Optional description of which fields were prefilled (e.g. "your name and contact information") |
| `note` | `string` | No | — | Additional explanatory note (e.g. "Changes here won't update your profile") |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Info-styled slim banner (blue)
- Info icon + "We've filled in some fields using [sourceLabel]."
- Optional `fieldsLabel` appended: "...using your VA.gov profile, including [fieldsLabel]."
- Optional `updateHref` link: "Update [sourceLabel]" (opens in new tab if external)
- Optional `note` in smaller muted text below main message
- Not dismissible; always visible while form is displayed

### Interactions
- Update link: navigates to the source profile for editing
- No other interactive elements

### States
- **Default**: info banner with source message
- **With update link**: update link visible
- **Without update link**: message only, no link

### Accessibility
- Root: `<div class="usa-prefill-notice">` — not `role="alert"` (not urgent); information rendered in normal flow
- Info icon: `aria-hidden="true"`
- Update link: if opens in new tab, `aria-label="Update [sourceLabel] (opens in a new tab)"` + `target="_blank" rel="noopener noreferrer"`
- `note` text: linked to main element via `aria-describedby` if consuming form reads it
- WCAG 2.1 AA: must not be the only way to know fields are pre-filled — fields themselves should also have visible values

### USWDS Conventions
- Root: `usa-alert usa-alert--info usa-alert--slim usa-prefill-notice`
- Update link: `usa-link`
- Note: `usa-prefill-notice__note` (smaller, muted)

## Test Scenarios (Given/When/Then)

**Scenario: Basic prefill notice**
- Given: `sourceLabel="your VA.gov profile"`
- When: rendered
- Then: "We've filled in some fields using your VA.gov profile." visible

**Scenario: Fields label appended**
- Given: `sourceLabel="your account"`, `fieldsLabel="your name and address"`
- When: rendered
- Then: message reads "...using your account, including your name and address."

**Scenario: Update link renders**
- Given: `updateHref="/profile"`, `sourceLabel="your profile"`
- When: rendered
- Then: "Update your profile" link pointing to "/profile" visible

**Scenario: Default update label**
- Given: `sourceLabel="your Login.gov account"`, `updateHref="/auth/profile"`, no `updateLabel`
- When: rendered
- Then: link text is "Update your Login.gov account"

**Scenario: Custom update label**
- Given: `updateLabel="Edit profile settings"`
- When: rendered
- Then: link text is "Edit profile settings"

**Scenario: Note text rendered**
- Given: `note="Changes you make here won't update your profile."`
- When: rendered
- Then: note text visible below main message in smaller text

**Scenario: External update link opens in new tab**
- Given: `updateHref="https://external.idp.gov/profile"`
- When: rendered
- Then: link has `target="_blank"` and `aria-label` includes "(opens in a new tab)"

**Scenario: No update link when updateHref omitted**
- Given: `updateHref` not provided
- When: rendered
- Then: no link element in DOM; message-only display

**Scenario: Info icon aria-hidden**
- Given: any PrefillNotice
- When: accessibility tree inspected
- Then: icon has `aria-hidden="true"`

## Edge Cases
- `sourceLabel` containing HTML: rendered as plain text (HTML-escaped)
- Multiple PrefillNotice components on same form: each renders independently (common in long forms with multiple prefill sources)
- `updateHref` is a relative path: no `target="_blank"`; navigates in same tab
