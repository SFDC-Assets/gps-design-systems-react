# Toggletip

## Overview
A button-triggered informational overlay that reveals a brief text explanation and auto-hides when focus moves elsewhere. More accessible than a hover-only `Tooltip` — designed for touch users and keyboard users who cannot hover. The key distinction: a Tooltip is `role="tooltip"` linked to a described element; a Toggletip is `role="status"` revealed by an explicit button click. Sources: Netherlands NL Design System `toggletip`, Australia GOLD. Used for glossary terms, field clarifications, and acronym expansions across the gov IDO sites.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `content` | `string \| ReactNode` | Yes | — | Tip content (typically short; 1–3 sentences max) |
| `label` | `string` | Yes | — | Accessible label for the trigger button (e.g. "More information about [term]") |
| `trigger` | `ReactNode` | No | — | Custom trigger element; defaults to an info icon button |
| `placement` | `'top'\|'bottom'\|'left'\|'right'` | No | `'top'` | Tip position relative to trigger |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Small circular icon button (ⓘ) + hidden tip panel
- Tip panel: rendered adjacent to button; hidden until button clicked

### Inputs
- Button click toggles tip open/closed
- Keyboard: Space/Enter on button toggles

### Events
- No custom events; internal toggle state only

### Expected Reactions
- Click trigger (closed) → tip panel appears; content announced by `aria-live="polite"` region
- Click trigger (open) → tip panel hides
- Focus leaves trigger AND tip → tip auto-hides
- Escape key → tip hides; focus stays on trigger

### Validation
- `content` must not be empty — log console.warn if empty string
- `label` must describe what additional information is provided (not just "info" or "help")

### Accessibility
- Trigger: `<button type="button" aria-label="{label}">` — NOT `aria-describedby` (that's for Tooltip)
- Tip panel: wrapped in `<div role="status" aria-live="polite" aria-atomic="true">` — content announced when panel appears
- When closed: `aria-live` container is empty (no stale content announced)
- When opened: content inserted into live region; screen reader announces it politely
- Focus management: tip panel has NO focus trap; focus stays on trigger button
- Auto-hide on blur: when focus leaves the trigger button, tip hides (with short delay to prevent flicker when moving between button and tip content)
- WCAG 2.1.1: operable by keyboard; Space/Enter toggles
- WCAG 1.4.13: tip content remains visible when pointer hovers over it (pointer persistence)

### USWDS Conventions
- Root: `usa-toggletip`
- Trigger: `usa-toggletip__trigger usa-button--unstyled`
- Panel: `usa-toggletip__panel`
- Live region: `usa-toggletip__live aria-live="polite"`

## Test Scenarios (Given/When/Then)

**Scenario: Tip hidden by default**
- Given: `<Toggletip content="Helps determine eligibility" label="More about eligibility" />`
- When: rendered
- Then: tip panel hidden; trigger button visible; live region empty

**Scenario: Click shows tip**
- Given: closed Toggletip
- When: user clicks trigger button
- Then: tip panel visible; content inserted into live region; screen reader announces content

**Scenario: Click again hides tip**
- Given: open tip
- When: trigger clicked again
- Then: tip hidden; live region cleared

**Scenario: Escape hides tip**
- Given: open tip; focus on trigger
- When: user presses Escape
- Then: tip hidden; focus remains on trigger button

**Scenario: Focus leave auto-hides**
- Given: open tip; trigger button focused
- When: user presses Tab to move focus away
- Then: tip hides after brief delay

**Scenario: role="status" on live region**
- Given: tip opens
- When: accessibility tree inspected
- Then: content appears in `role="status"` `aria-live="polite"` element

**Scenario: Trigger aria-label**
- Given: `label="More information about SNAP benefits"`
- When: rendered
- Then: trigger button `aria-label="More information about SNAP benefits"`

**Scenario: Space key toggles**
- Given: trigger focused; tip closed
- When: Space pressed
- Then: tip opens; live region populated

**Scenario: Custom trigger element**
- Given: `trigger={<span>What is this?</span>}`
- When: rendered
- Then: custom element used as trigger; wrapped in button if not already a button

## Edge Cases
- `content` as ReactNode: inserted into live region; complex HTML may not be fully announced by all screen readers — keep content simple
- Tip near viewport edge: positioned to stay in viewport; may overlap other content
- Multiple Toggletips on same page: each manages independent state; all live regions present in DOM but empty when tip is closed
