# GovBanner

## Overview
The expandable "An official website of the United States government" trust strip, rendered at the very top of every page. The USWDS `Banner` component provides the flag/text bar but not the collapsible "Here's how you know" section with dot-gov and HTTPS trust indicators. This component combines both. Sources: every US .gov site, VA.gov, FOIA.gov, vote.gov, all USWDS showcase sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `tld` | `'gov' \| 'mil'` | No | `'gov'` | Adjusts messaging for .gov vs .mil sites |
| `agencyType` | `'federal' \| 'state'` | No | `'federal'` | Adjusts copy (federal: "United States government"; state: uses agencyName) |
| `agencyName` | `string` | No | — | Agency name for state variant (e.g. "State of California") |
| `defaultOpen` | `boolean` | No | `false` | Whether expanded panel is open on mount |
| `lang` | `string` | No | `'en'` | Language code; drives built-in i18n strings |
| `className` | `string` | No | — | Additional CSS classes on root element |

## Behavior Specifications

### Rendering
- Renders a `<section>` with `aria-label="Official website"` at the very top of the page
- Displays US flag emoji or image, followed by "An official website of the United States government" text
- "Here's how you know" toggle button (chevron icon, rotates on expand)
- Collapsed by default; expands to reveal two panels side-by-side (desktop) or stacked (mobile):
  - **Dot-gov panel**: lock icon + "Official .gov websites use .gov / A .gov website belongs to an official government organization in the United States."
  - **HTTPS panel**: padlock icon + "Secure .gov websites use HTTPS / A lock or https:// means you've safely connected to the .gov website."

### Interactions
- Clicking "Here's how you know" toggles the expanded panel open/closed
- Clicking again collapses it
- State is local (not persisted); resets on page navigation

### States
- **Collapsed** (default): only the flag + text + toggle button visible
- **Expanded**: full two-panel explanation visible below the header line
- **State variant**: substitutes "United States government" with `agencyName`
- **Mil variant**: adjusts explanation text for .mil domains

### Accessibility
- Root `<section>` has `aria-label="Official website"`
- Toggle button has `aria-expanded="true|false"` and `aria-controls` pointing to the panel id
- Expanded panel has `id` matching the `aria-controls` value and `hidden` attribute when collapsed
- Focus stays on toggle button after click (does not move into panel)
- Screen reader announcement on expand: panel content is read naturally when expanded
- WCAG 2.1 AA: color contrast ≥ 4.5:1; focus ring visible on toggle button

### USWDS Conventions
- Root: `usa-banner`
- Header row: `usa-banner__header`
- Toggle button: `usa-banner__button`
- Content panel: `usa-banner__content`
- Each explanation column: `usa-banner__guidance`
- Icons use `usa-icon` sprite
- Background: `$theme-color-base-lightest` or custom banner background token
- Collapses to single column below `mobile-lg` breakpoint

## Test Scenarios (Given/When/Then)

**Scenario: Default render — collapsed**
- Given: `<GovBanner />` with no props
- When: component mounts
- Then: flag text and "Here's how you know" button are visible; explanation panel is hidden (`hidden` attribute present)

**Scenario: Expand on click**
- Given: collapsed GovBanner
- When: user clicks "Here's how you know" button
- Then: explanation panel becomes visible; button `aria-expanded` changes to `true`; chevron icon rotates

**Scenario: Collapse on second click**
- Given: expanded GovBanner
- When: user clicks the toggle button again
- Then: panel hides; `aria-expanded` becomes `false`; chevron returns to original rotation

**Scenario: defaultOpen prop**
- Given: `<GovBanner defaultOpen={true} />`
- When: component mounts
- Then: explanation panel is visible without any user interaction; button has `aria-expanded="true"`

**Scenario: State/agency variant**
- Given: `<GovBanner agencyType="state" agencyName="State of California" />`
- When: rendered
- Then: text reads "An official website of the State of California government" (or equivalent); dot-gov explanation is adjusted

**Scenario: Mil variant**
- Given: `<GovBanner tld="mil" />`
- When: rendered
- Then: explanation copy references .mil instead of .gov

**Scenario: Keyboard interaction**
- Given: focused on "Here's how you know" button
- When: user presses Enter or Space
- Then: panel expands/collapses same as click; focus remains on button

**Scenario: Screen reader label**
- Given: component renders
- When: screen reader encounters the section
- Then: section is announced with "Official website" landmark label before reading button text

**Scenario: aria-expanded updates**
- Given: GovBanner in any state
- When: panel transitions between open and closed
- Then: `aria-expanded` value on button correctly reflects current state synchronously

## Edge Cases
- Very long `agencyName` must not break layout; truncate with ellipsis at 60ch
- Must not show duplicate instances on a page (consumer responsibility but document it)
- `lang` prop changes should swap all built-in string content simultaneously
- If JavaScript fails to load, render in expanded/visible state by default (progressive enhancement)
