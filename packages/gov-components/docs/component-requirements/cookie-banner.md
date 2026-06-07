# CookieBanner

## Overview
A cookie/tracking consent management banner displayed on first visit. Allows users to accept all cookies, reject non-essential cookies, or manage preferences by category. Persists the user's choice in localStorage so it is not shown again. Sources: GOV.UK Design System, Netherlands NL, NSW Design System, France DSFR `consentManagement` module. Required for any gov site with analytics or third-party scripts.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `onAcceptAll` | `() => void` | Yes | — | Called when user accepts all cookies |
| `onRejectAll` | `() => void` | Yes | — | Called when user rejects non-essential cookies |
| `onSavePreferences` | `(prefs: Record<string, boolean>) => void` | No | — | Called when user saves custom category selections |
| `categories` | `CookieCategory[]` | No | `[]` | Array of cookie categories for manage view |
| `privacyPolicyHref` | `string` | Yes | — | Link to full privacy/cookie policy |
| `cookiePolicyHref` | `string` | No | — | Separate cookie policy link (if different from privacy) |
| `storageKey` | `string` | No | `'cookie-consent'` | localStorage key for persisting choice |
| `defaultOpen` | `boolean` | No | `true` | Show banner on mount (set false if pre-checking storage externally) |
| `className` | `string` | No | — | Additional CSS classes |

### CookieCategory type
```ts
{
  id: string;
  label: string;
  description: string;
  required?: boolean;   // required categories cannot be toggled off
  defaultEnabled?: boolean;
}
```

## Behavior Specifications

### Rendering
- **Default view**: heading ("Cookies on [site name]") + brief explanation + Privacy Policy link + "Accept all cookies" button + "Reject all cookies" button + optional "Manage cookies" link (shown only if `categories` provided)
- **Manage view** (toggled by "Manage cookies"): list of category toggles (one per category); required categories shown as checked/disabled; "Save cookie settings" + "Accept all" + "Reject all" buttons; "Back" link returns to default view
- **Hidden**: when stored consent exists in localStorage, banner does not render (render null)

### Interactions
- "Accept all": fires `onAcceptAll`, writes `{accepted: true, rejected: false, preferences: all-true}` to localStorage, hides banner
- "Reject all": fires `onRejectAll`, writes `{accepted: false, rejected: true, preferences: required-only}` to localStorage, hides banner
- "Manage cookies": switches to manage view
- "Save cookie settings": fires `onSavePreferences(currentToggles)`, writes preferences to localStorage, hides banner
- Toggle on required category: no-op; required categories cannot be changed
- "Back": returns to default view without saving

### States
- **Default view**: initial state, no prior choice
- **Manage view**: expanded category controls
- **Accepted**: hidden
- **Rejected**: hidden
- **Custom saved**: hidden

### Accessibility
- Banner renders at top of document as `<section role="dialog" aria-modal="false" aria-label="Cookie consent">` — not a true modal (page content remains accessible)
- Focus: on mount, focus moves to the first interactive element (Accept button)
- Keyboard trap is NOT applied — user can Tab past the banner
- Required category toggles have `aria-disabled="true"` and `disabled` attribute
- All category descriptions are associated with their toggle via `aria-describedby`
- "Back" button returns focus to "Manage cookies" link in default view
- WCAG 2.1 AA color contrast; toggle states have visible indication beyond color alone

### USWDS Conventions
- Root: `usa-cookie-banner`
- Buttons: primary (`usa-button`) for Accept all; outline (`usa-button--outline`) for Reject all
- Toggles: `usa-toggle` or custom `usa-cookie-category` pattern
- Fixed to bottom of viewport on desktop; static at top on mobile
- `z-index` above main content but below modals

## Test Scenarios (Given/When/Then)

**Scenario: Banner hidden when consent already stored**
- Given: localStorage contains `cookie-consent` key with a valid choice
- When: `<CookieBanner>` mounts
- Then: nothing renders

**Scenario: Accept all stores preference and hides banner**
- Given: no prior consent stored; `onAcceptAll` spy
- When: user clicks "Accept all cookies"
- Then: `onAcceptAll` called once; banner unmounts; localStorage contains acceptance record

**Scenario: Reject all stores preference and hides banner**
- Given: no prior consent; `onRejectAll` spy
- When: user clicks "Reject all cookies"
- Then: `onRejectAll` called; banner hidden; localStorage records rejection

**Scenario: Manage view toggles**
- Given: `categories` prop has analytics (optional) and functional (required) entries
- When: user clicks "Manage cookies"
- Then: manage view shown with two toggles; functional toggle is disabled/checked; analytics toggle is enabled and unchecked by default

**Scenario: Required category cannot be toggled**
- Given: manage view, required category toggle
- When: user clicks the required toggle
- Then: toggle state does not change; `aria-disabled="true"` present

**Scenario: Save custom preferences**
- Given: manage view; user enables analytics toggle
- When: user clicks "Save cookie settings"
- Then: `onSavePreferences` called with `{analytics: true, functional: true}`; banner hidden; preferences written to localStorage

**Scenario: Back button returns to default view**
- Given: manage view open
- When: user clicks "Back"
- Then: default view shown; no preferences saved; focus returns to "Manage cookies" link

**Scenario: Focus moves to Accept button on mount**
- Given: no prior consent
- When: component mounts
- Then: Accept all button receives programmatic focus

**Scenario: Privacy policy link present**
- Given: `privacyPolicyHref="/privacy"`
- When: rendered in default view
- Then: link to "/privacy" is visible and keyboard-accessible

**Scenario: storageKey customization**
- Given: `storageKey="my-site-consent"`
- When: user accepts all
- Then: localStorage key is `my-site-consent`, not `cookie-consent`

## Edge Cases
- `categories` empty array: "Manage cookies" link not shown; only Accept/Reject
- `localStorage` unavailable (private browsing, security policy): banner must not crash; show banner every page load and omit persistence silently
- Banner re-shown if localStorage entry is corrupted/malformed (parse error → treat as no consent)
- `defaultOpen={false}`: consumer is responsible for showing when appropriate; component renders null immediately
