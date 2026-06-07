# ExitThisPage

## Overview
A high-visibility escape button that allows users to immediately leave a sensitive service by navigating to a neutral external site (e.g. a weather site or news site). Critical for services involving domestic abuse, immigration, or any situation where a user may need to quickly hide what they're doing. Confirmed as a cross-system government standard by both GOV.UK and NSW Design System (`quick-exit`). Applicable to our Justice Portal and Constituent Self-Service sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `href` | `string` | No | `'https://www.bbc.co.uk/weather'` | Neutral destination URL (should be innocuous) |
| `label` | `string` | No | `'Exit this page'` | Visible button label |
| `activationKey` | `string` | No | `'Escape'` | Keyboard key that triggers exit (fires on double-press of Escape by default) |
| `pressCount` | `number` | No | `3` | Number of key presses required to trigger (default: 3 Escape presses) |
| `clearHistory` | `boolean` | No | `true` | Whether to attempt clearing browser history before navigating |
| `position` | `'sticky-top' \| 'fixed-top' \| 'inline'` | No | `'sticky-top'` | Rendering position |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- High-contrast button (typically red or dark with white text) always visible on screen
- `sticky-top`: sticks to top of viewport when page scrolls; does not overlap content when page at top
- `fixed-top`: always fixed to top-right of viewport
- `inline`: renders in document flow (for custom placement by consumer)
- Button is always keyboard-reachable and visible — does not hide or collapse

### Interactions
- **Click**: immediately navigates to `href`; if `clearHistory={true}`, calls `window.history.replaceState` to replace current entry before navigating
- **Keyboard shortcut**: `pressCount` presses of `activationKey` within 1 second triggers exit
  - On first/second press: brief visible/audible feedback (e.g. button flashes)
  - On final press: exit triggered
- **After exit**: browser Back button should not return to the sensitive service page (achieved via history manipulation)

### States
- **Default**: visible, ready
- **Key-press primed** (1–2 presses of shortcut): button flashes/pulses briefly
- **Triggered**: navigation occurs; no visible state change needed

### Accessibility
- Rendered as `<a>` (not `<button>`) so that it works even if JavaScript fails — the `href` is still navigable
- `aria-label` must fully describe the action: "Exit this page — press Escape 3 times to exit quickly"
- Keyboard shortcut: announced in a screen-reader-only help text near the button ("Press Escape 3 times to exit quickly")
- Must be the first focusable element on the page (before skip-nav) OR reliably reachable by one Tab press — some implementations place it as the last element (consumer decision)
- `aria-live="assertive"` region: when keyboard shortcut countdown is in progress, announce "Press Escape again to exit" to screen readers
- WCAG 2.1 SC 2.5.3: button label matches visible text
- WCAG 2.1 AA: button must remain visible and operable at all zoom levels up to 400%

### USWDS Conventions
- Root: `usa-exit-page`
- Button: `usa-button usa-exit-page__button` — uses `$theme-color-error` background or `$theme-color-primary-darker`
- Sticky wrapper: `usa-exit-page__wrapper position:sticky top:0 z-index:9999`
- Screen-reader hint: `usa-sr-only`

## Test Scenarios (Given/When/Then)

**Scenario: Button always visible on scroll**
- Given: `position="sticky-top"`; long page
- When: user scrolls down 500px
- Then: button remains visible at top of viewport

**Scenario: Click navigates to href**
- Given: `href="https://www.google.com"`; button clicked
- When: click event fires
- Then: navigation to "https://www.google.com" occurs

**Scenario: Keyboard shortcut triggers after pressCount**
- Given: `pressCount={3}`, `activationKey="Escape"` (defaults)
- When: user presses Escape 3 times within 1 second
- Then: navigation to `href` triggered

**Scenario: Fewer than pressCount presses do not trigger**
- Given: `pressCount={3}`
- When: user presses Escape only twice
- Then: no navigation; button briefly pulses

**Scenario: Shortcut resets if presses too slow**
- Given: user presses Escape once; waits 2 seconds; presses Escape again
- When: second press occurs > 1 second after first
- Then: counter resets; two presses total do not trigger exit

**Scenario: clearHistory replaces history entry**
- Given: `clearHistory={true}`; button clicked
- When: navigation occurs
- Then: `window.history.replaceState` called before navigating; back button does not return to the page

**Scenario: Works without JavaScript**
- Given: JavaScript disabled
- When: button rendered and clicked
- Then: `<a href="...">` navigates to href directly; no JS required for basic exit

**Scenario: Keyboard shortcut screen reader hint**
- Given: component rendered
- When: accessibility tree inspected
- Then: sr-only text near button reads "Press Escape 3 times to exit quickly"

**Scenario: First focusable element or early tab stop**
- Given: ExitThisPage at top of page
- When: user presses Tab on page load
- Then: ExitThisPage button is reachable within 1–2 Tab presses

## Edge Cases
- Multiple ExitThisPage components on same page: only one should handle keyboard shortcut (use a context/singleton pattern)
- `href` pointing to a page on the same domain: still works; may not provide the desired anonymity (document this limitation)
- User with slow keyboard repeat: `pressCount=3` within 1 second may be challenging; consider making timeout configurable
- Mobile: keyboard shortcut not applicable; button tap works normally
