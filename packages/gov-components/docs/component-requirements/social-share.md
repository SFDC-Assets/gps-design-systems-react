# SocialShare

## Overview
A set of social media sharing buttons and a clipboard copy action for sharing the current page across platforms. Rendered inline within page content (e.g. at the bottom of articles) or as a fixed floating column. Sources: Argentina Poncho `social` component. Used on news articles, grant announcements, and press releases in the gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `url` | `string` | No | `window.location.href` | URL to share |
| `title` | `string` | No | `document.title` | Page title for share metadata |
| `platforms` | `SharePlatform[]` | No | all | Platforms to show |
| `variant` | `'inline' \| 'floating'` | No | `'inline'` | Inline in content or fixed floating column |
| `size` | `'sm' \| 'md'` | No | `'md'` | Button size |
| `label` | `string` | No | `'Share this page'` | Visible section label |
| `className` | `string` | No | — | Additional CSS classes |

### SharePlatform type
`'twitter' | 'facebook' | 'linkedin' | 'email' | 'copy'`

## Behavior Specifications

### Rendering
- Section heading (`label`) above button group
- One button/link per platform with icon + accessible label
- `variant="floating"`: `position: fixed` on the side of the viewport (left or right)
- `variant="inline"`: renders in normal document flow

### Inputs
- `url`: defaults to `window.location.href` — safe in browser; SSR must provide explicit value
- `title`: used in share message text for Twitter/LinkedIn/email

### Events
- **`onShare`** `(platform: SharePlatform) => void`: fired when any share action triggers
- **Copy button**: fires `onShare('copy')` + writes `url` to clipboard

### Expected Reactions
- Twitter: opens `https://twitter.com/intent/tweet?url={url}&text={title}` in new window (600×400px)
- Facebook: opens `https://www.facebook.com/sharer/sharer.php?u={url}` in new window
- LinkedIn: opens `https://www.linkedin.com/shareArticle?url={url}&title={title}` in new window
- Email: opens `mailto:?subject={title}&body={url}` (native mail client)
- Copy: `navigator.clipboard.writeText(url)` → button shows "Copied!" for 2 seconds → returns to "Copy link"

### Validation
- `url` must be a valid URL string; invalid URL still passed to platform — platform handles error
- `platforms` empty array: renders nothing (no buttons); renders label only if consumer includes it

### Accessibility
- Section: `<section aria-label="{label}">` or `<div role="group" aria-label="{label}">`
- Each share link: `<a target="_blank" rel="noopener noreferrer" aria-label="Share on {platform name} (opens new window)">`
- Email: `<a href="mailto:...">` — standard link; no `target="_blank"`
- Copy button: `<button type="button">`; during "Copied!" state: `aria-label="Link copied to clipboard"`
- Icons: `aria-hidden="true"` on all icons — button/link labels provide the accessible name
- `floating` variant: `aria-label` on containing region identifies purpose to screen readers
- WCAG 2.1.1: all share actions keyboard accessible

### USWDS Conventions
- Root: `usa-social-share`
- Buttons/links: `usa-social-share__button usa-button--unstyled`
- Platform modifier: `usa-social-share__button--twitter`, etc.
- Floating: `usa-social-share--floating position:fixed`

## Test Scenarios (Given/When/Then)

**Scenario: Default inline render**
- Given: `<SocialShare />`
- When: rendered
- Then: "Share this page" label + all 5 platform buttons visible

**Scenario: Twitter opens new window**
- Given: `url="https://example.gov/news"`, `title="New Program"`
- When: user clicks Twitter button
- Then: new window/tab opens with Twitter intent URL containing url and title

**Scenario: Copy to clipboard**
- Given: copy platform enabled; `url="https://example.gov/news"`; `navigator.clipboard.writeText` spied
- When: user clicks "Copy link"
- Then: `clipboard.writeText("https://example.gov/news")` called; button shows "Copied!" for 2 seconds

**Scenario: Copy confirmation resets after 2 seconds**
- Given: user clicked copy
- When: 2 seconds elapse
- Then: button label returns to "Copy link"

**Scenario: Subset of platforms**
- Given: `platforms={['email','copy']}`
- When: rendered
- Then: only email and copy buttons visible; no Twitter/Facebook/LinkedIn

**Scenario: onShare fires on each action**
- Given: `onShare` spy
- When: user clicks LinkedIn
- Then: `onShare('linkedin')` called

**Scenario: Icons aria-hidden**
- Given: any SocialShare
- When: accessibility tree inspected
- Then: all icons have `aria-hidden="true"`

**Scenario: Share link labels include platform name**
- Given: Facebook button rendered
- When: accessibility tree inspected
- Then: accessible name includes "Facebook"

**Scenario: Email opens mailto**
- Given: `title="Grant Notice"`, `url="https://example.gov"`
- When: user clicks email button
- Then: link href is `mailto:?subject=Grant%20Notice&body=https://example.gov`

**Scenario: Floating variant is fixed**
- Given: `variant="floating"`
- When: rendered
- Then: container has `position: fixed` styling

## Edge Cases
- SSR: `window.location.href` unavailable — `url` prop must be provided; otherwise defaults to `''`
- `navigator.clipboard` unavailable (HTTP, old browser): copy button fires `document.execCommand('copy')` fallback; if that also fails, shows error toast
- `url` containing special characters: URL-encoded before insertion into share URLs
