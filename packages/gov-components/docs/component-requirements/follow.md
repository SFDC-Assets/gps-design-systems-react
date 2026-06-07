# Follow

## Overview
A composed "Follow us" section combining a newsletter email signup form and social media follow links into a single reusable unit. Used on news, announcements, and agency pages to help citizens stay informed. Sources: France DSFR `Follow` component. Applicable to Grantmaking (funding opportunity alerts), Recruitment (job alerts), and Emergency Response Management (alert subscriptions) sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `heading` | `string` | No | `'Stay connected'` | Section heading |
| `newsletterAction` | `string` | No | — | Form action URL for newsletter signup; if omitted, newsletter section hidden |
| `newsletterLabel` | `string` | No | `'Subscribe to updates'` | Email input label |
| `newsletterButtonLabel` | `string` | No | `'Subscribe'` | Submit button label |
| `onSubscribe` | `(email: string) => void` | No | — | Called with email on form submit |
| `socialLinks` | `SocialLink[]` | No | `[]` | Social media follow links |
| `className` | `string` | No | — | Additional CSS classes |

### SocialLink type
```ts
{
  platform: 'twitter' | 'facebook' | 'linkedin' | 'instagram' | 'youtube' | 'github';
  href: string;
  label?: string;      // Defaults to "Follow us on {platform}"
}
```

## Behavior Specifications

### Rendering
- Section heading
- If `newsletterAction` or `onSubscribe` provided: email input + subscribe button
- If `socialLinks` provided: row of platform icon links
- Both newsletter and social links can appear together

### Inputs
- Email input: `type="email"` with label; no auto-submit
- Social links: standard `<a>` links opening in new tab

### Events
- **`onSubscribe`** `(email: string) => void`: fires on form submit with trimmed email value
- Form submit: if `newsletterAction` provided AND `onSubscribe` not provided, form submits to `newsletterAction` naturally

### Expected Reactions
- Valid email + click Subscribe: `onSubscribe(email)` fires; consumer handles confirmation
- Empty email + submit: HTML5 validation blocks; no `onSubscribe` call
- Invalid email + submit: HTML5 validation shows error; no `onSubscribe` call

### Validation
- Email validated by HTML5 `type="email"` + `required`; no additional custom validation
- `socialLinks` with unknown platform: renders with generic icon; log console.warn

### Accessibility
- Root: `<section aria-labelledby="follow-heading">`
- Heading: `id="follow-heading"`
- Newsletter: `<form>` with `<label>` + `<input type="email">` + `<button type="submit">`
- Social links: `<ul>` with `<li>` per link; each `<a target="_blank">` with `aria-label="Follow us on {platform} (opens in a new tab)"`
- Platform icons: `aria-hidden="true"`
- WCAG 1.3.5: email input has `autocomplete="email"`

### USWDS Conventions
- Root: `usa-follow`
- Newsletter: `usa-follow__newsletter usa-form`
- Social list: `usa-follow__social usa-list--unstyled`
- Social link: `usa-follow__social-link usa-link`
- Subscribe button: `usa-button`

## Test Scenarios (Given/When/Then)

**Scenario: Newsletter form renders**
- Given: `newsletterAction="/subscribe"`, `onSubscribe` spy
- When: rendered
- Then: email input with label + Subscribe button visible

**Scenario: onSubscribe fires with email**
- Given: `onSubscribe` spy; user types "user@agency.gov" in input
- When: form submitted
- Then: `onSubscribe("user@agency.gov")` called

**Scenario: Empty email blocked by HTML5 validation**
- Given: email input empty; user clicks Subscribe
- When: submit attempted
- Then: HTML5 validation error shown; `onSubscribe` not called

**Scenario: Social links render**
- Given: `socialLinks=[{platform:'twitter', href:'https://twitter.com/agency'}]`
- When: rendered
- Then: Twitter link with icon visible; opens in new tab

**Scenario: Social link aria-label**
- Given: Twitter platform link
- When: accessibility tree inspected
- Then: `aria-label="Follow us on Twitter (opens in a new tab)"`

**Scenario: No newsletter section when omitted**
- Given: no `newsletterAction` and no `onSubscribe`
- When: rendered
- Then: no email form rendered; social links still shown (if provided)

**Scenario: No social links when empty**
- Given: `socialLinks=[]`
- When: rendered
- Then: no social link list; newsletter section still shown (if provided)

**Scenario: Section landmark**
- Given: any Follow component
- When: accessibility tree inspected
- Then: `<section aria-labelledby="follow-heading">` present

## Edge Cases
- Both `newsletterAction` and `onSubscribe` provided: form uses `onSubmit` + `e.preventDefault()`; `onSubscribe` fires; form does NOT submit to `newsletterAction`
- Very long `heading`: wraps; section layout not broken
- `socialLinks` with duplicate platforms: both render (e.g. two Twitter accounts with different hrefs)
