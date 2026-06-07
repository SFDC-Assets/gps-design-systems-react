# Drawer

## Overview
A side panel that slides in from the left or right edge of the screen, overlaying the main content without navigating away from the page.

> **Implementation note:** `Drawer` wraps `@radix-ui/react-dialog` as its behavioral foundation. Radix Dialog provides the focus trap, `aria-modal`, portal, scroll lock, Escape key handling, and restore-focus — all of which are specified below. The USWDS slide-in CSS and class names are applied as a styled layer on top. Do NOT re-implement focus trap logic from scratch. `IntakeFlyout` and `FiltersPanel` (mobile drawer mode) compose `Drawer` and therefore inherit Radix Dialog behavior. Used for secondary content, filter panels, detail views, and supplementary forms that don't warrant a full page or a blocking modal. Sources: Netherlands NL Design System `Drawer`, UAE Design System. Applicable to mobile filter panel in FiltersPanel, supplementary case details in the Justice Portal and Constituent Self-Service sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `open` | `boolean` | Yes | — | Controlled open/closed state |
| `onClose` | `() => void` | Yes | — | Called when drawer should close |
| `children` | `ReactNode` | Yes | — | Drawer content |
| `heading` | `string` | No | — | Drawer panel heading |
| `side` | `'left' \| 'right'` | No | `'right'` | Which side the drawer slides from |
| `width` | `string` | No | `'320px'` | Drawer panel width on desktop |
| `closeLabel` | `string` | No | `'Close'` | Close button accessible label |
| `overlay` | `boolean` | No | `true` | Whether to show a dimming overlay behind the drawer |
| `trapFocus` | `boolean` | No | `true` | Whether to trap keyboard focus inside the drawer when open |
| `restoreOnClose` | `boolean` | No | `true` | Whether to restore focus to trigger element on close |
| `className` | `string` | No | — | Additional CSS classes on drawer panel |

## Behavior Specifications

### Rendering
- Renders via `ReactDOM.createPortal` at document body
- Panel slides in from `side` when `open` becomes true; slides out when false
- Optional overlay (`<div class="usa-drawer__overlay">`) behind panel; clicking overlay triggers `onClose`
- Panel: optional heading + close button (×) in header bar + `children` content + optional footer slot
- Width: `width` prop on desktop; 100vw on mobile
- Scroll: panel content scrolls independently; main page scroll locked when `overlay={true}` and open

### Interactions
- Overlay click: fires `onClose`
- Close button click: fires `onClose`
- Escape key (when `trapFocus={true}`): fires `onClose`
- Consumer controls open/closed state via `open` prop

### States
- **Closed**: panel off-screen; no overlay; main content fully interactive
- **Open**: panel on-screen; overlay present (if enabled); main content beneath overlay
- **Opening/closing**: CSS slide animation (~200ms)

### Accessibility
- Panel: `role="dialog"` with `aria-modal="true"` (background content inert when open)
- Heading: `aria-labelledby` on dialog pointing to heading element ID; `aria-label` if no heading
- Focus management:
  - On open: focus moves to first focusable element inside drawer (or the heading)
  - Focus trap: Tab/Shift+Tab cycle through focusable elements within drawer only (when `trapFocus={true}`)
  - On close: focus returns to the element that triggered the drawer (`restoreOnClose={true}`)
- Escape key: closes drawer
- Background: `aria-hidden="true"` applied to main content root when drawer open (inert background)
- Close button: `aria-label="{closeLabel}"`
- WCAG 2.4.3: focus order maintained; WCAG 2.1.2: no keyboard trap (Escape always closes)

### USWDS Conventions
- Root portal: `usa-drawer-root`
- Overlay: `usa-drawer__overlay`
- Panel: `usa-drawer__panel usa-drawer__panel--{side}`
- Header: `usa-drawer__header`
- Close button: `usa-drawer__close usa-button--unstyled`
- Body: `usa-drawer__body`

## Test Scenarios (Given/When/Then)

**Scenario: Opens when open={true}**
- Given: `open={false}`; then `open={true}`
- When: prop changes
- Then: panel slides in; visible in DOM; overlay present

**Scenario: Closes on overlay click**
- Given: open drawer; `onClose` spy
- When: user clicks overlay
- Then: `onClose` called once

**Scenario: Closes on close button click**
- Given: open drawer; `onClose` spy
- When: user clicks × button
- Then: `onClose` called once

**Scenario: Closes on Escape key**
- Given: open drawer; focus inside drawer
- When: user presses Escape
- Then: `onClose` called

**Scenario: Focus moves inside on open**
- Given: drawer opens
- When: `open` becomes true
- Then: focus moves to first focusable element inside drawer

**Scenario: Focus trap — Tab stays inside**
- Given: open drawer; `trapFocus={true}`; focus on last focusable element
- When: user presses Tab
- Then: focus wraps to first focusable element inside drawer

**Scenario: Focus restored on close**
- Given: drawer opened by a trigger button; `restoreOnClose={true}`
- When: drawer closes
- Then: focus returns to the trigger button

**Scenario: Background aria-hidden**
- Given: drawer open
- When: accessibility tree inspected
- Then: main content container has `aria-hidden="true"`

**Scenario: role="dialog" and aria-modal**
- Given: drawer open
- When: DOM inspected
- Then: panel has `role="dialog"` and `aria-modal="true"`

**Scenario: Left side drawer**
- Given: `side="left"`
- When: rendered open
- Then: panel slides in from the left side of viewport

## Edge Cases
- No heading provided: `aria-label` on dialog required; consumer must provide meaningful label via another prop or ensure heading is always used
- `overlay={false}` + `trapFocus={true}`: valid combination; background accessible but Tab still trapped in panel
- Nested drawers: each manages its own focus trap; outer drawer's trap pauses when inner opens (complex — document as not supported; recommend using modals for nested dialogs)
- Very wide content inside drawer: drawer scrolls vertically; no horizontal scroll
