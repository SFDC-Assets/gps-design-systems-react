# ExternalLinkModal

## Overview
An interstitial modal warning displayed before the user navigates away from a government site to an external domain. Ensures users are informed they are leaving the official site and that the destination is not endorsed by the government agency. Sources: NY.gov (interstitial for all outbound links), CA DMV (before Google Translate). Can be configured to intercept all external links on a page automatically.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `open` | `boolean` | Yes | — | Controlled open state |
| `href` | `string` | No | — | The external URL the user is attempting to visit |
| `onConfirm` | `() => void` | Yes | — | Called when user confirms navigation ("Visit site") |
| `onCancel` | `() => void` | Yes | — | Called when user cancels |
| `heading` | `string` | No | `'You are leaving [site name]'` | Modal heading |
| `body` | `string \| ReactNode` | No | — | Custom warning body (replaces default) |
| `confirmLabel` | `string` | No | `'Visit site'` | Confirm button label |
| `cancelLabel` | `string` | No | `'Go back'` | Cancel button label |
| `siteName` | `string` | No | — | Name of the current site (used in default heading/body) |
| `className` | `string` | No | — | Additional CSS classes on modal |

### AutoIntercept (helper component)
```ts
// Renders nothing visible; intercepts all <a href> clicks on children where href is external
<ExternalLinkAutoIntercept siteName="Benefits Portal" excludeDomains={['trusted.gov']}>
  {pageContent}
</ExternalLinkAutoIntercept>
```

## Behavior Specifications

### Rendering
- Standard modal dialog: heading + body + two buttons (Visit site / Go back)
- Default body: "You are about to visit an external website. Links to external sites do not constitute endorsement by [siteName]."
- Optionally shows the destination URL (muted text below body): `href` prop
- Buttons: primary "Visit site" + secondary/outline "Go back"

### Interactions
- "Visit site": fires `onConfirm`; consumer handles actual navigation (e.g. `window.open(href, '_blank')`)
- "Go back" or overlay click or Escape: fires `onCancel`; modal closes; no navigation
- After `onConfirm`: modal closed by consumer (set `open={false}`)
- AutoIntercept: attaches click listener; when external `<a>` clicked, captures `href`, prevents default navigation, opens modal

### States
- **Open**: modal visible with warning
- **Closed**: nothing rendered

### Accessibility
- Standard modal accessibility: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` pointing to heading
- Focus: moves to "Go back" button on open (safer default — prevents accidental confirmation)
- Focus trap: Tab cycles between "Go back" and "Visit site" only
- Escape: fires `onCancel`
- On close: focus returns to the link that triggered the modal
- "Visit site" button: `aria-label="Visit site, [domain]"` — includes domain so screen reader users know destination before confirming
- WCAG 2.4.4: modal clearly communicates purpose; heading identifies the warning

### USWDS Conventions
- Uses `usa-modal` base component
- Confirm button: `usa-button` (primary)
- Cancel button: `usa-button--outline`
- Destination URL: `usa-modal__detail` — small muted text

## Test Scenarios (Given/When/Then)

**Scenario: Modal opens with correct heading**
- Given: `open={true}`, `href="https://external.com"`, `siteName="Benefits Portal"`
- When: rendered
- Then: "You are leaving Benefits Portal" heading visible

**Scenario: "Visit site" fires onConfirm**
- Given: `onConfirm` spy
- When: user clicks "Visit site"
- Then: `onConfirm` called; modal closes (consumer sets `open=false`)

**Scenario: "Go back" fires onCancel**
- Given: `onCancel` spy
- When: user clicks "Go back"
- Then: `onCancel` called

**Scenario: Escape fires onCancel**
- Given: open modal; `onCancel` spy
- When: user presses Escape
- Then: `onCancel` called

**Scenario: Focus on Go back button on open**
- Given: modal opens
- When: `open` becomes true
- Then: "Go back" button receives focus

**Scenario: Focus trap**
- Given: open modal; focus on "Go back"
- When: user presses Tab
- Then: focus moves to "Visit site"; Tab again returns to "Go back" (trap within modal)

**Scenario: Destination URL shown in modal**
- Given: `href="https://external-site.com/page"`
- When: rendered
- Then: destination URL or domain visible in modal body

**Scenario: Visit site button includes domain in aria-label**
- Given: `href="https://example.org"`
- When: accessibility tree inspected
- Then: "Visit site" button has `aria-label` containing "example.org"

**Scenario: AutoIntercept captures external link click**
- Given: `<ExternalLinkAutoIntercept>` wrapping a page with an external `<a href="https://external.com">`
- When: user clicks that link
- Then: default navigation prevented; modal opens with `href="https://external.com"`

## Edge Cases
- `href` is undefined: modal renders without showing a destination URL; "Visit site" button fires `onConfirm` which may not navigate
- Same-domain links accidentally passed: `onConfirm` should navigate; consumer responsible for only passing external links
- AutoIntercept with `excludeDomains`: links to trusted.gov skip the modal and navigate directly
