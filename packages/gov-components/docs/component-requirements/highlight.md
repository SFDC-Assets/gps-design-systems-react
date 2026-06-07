# Highlight

## Overview
A typographic emphasis block for key policy statements, standout facts, or pull-out text that needs to carry more visual weight than a body paragraph but is not a warning or error. Heavier and more prominent than `Callout` (which is smaller and container-like) — `Highlight` is designed to display large, visually impactful text like a section introduction or a key finding. Sources: France DSFR `Highlight` component.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `children` | `ReactNode` | Yes | — | The highlighted text or content |
| `heading` | `string` | No | — | Optional bold heading above the highlight text |
| `headingLevel` | `3 \| 4 \| 5` | No | `3` | Heading element level |
| `size` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Text size variant |
| `color` | `'default' \| 'primary' \| 'secondary'` | No | `'default'` | Left-border color theme |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- Left-bordered block with larger-than-body text
- `sm`: body text size + light left border
- `md`: 1.25× body size + medium left border
- `lg`: 1.5× body size + heavy left border (prominent statement)
- Optional bold heading above the text
- No dismiss, no icon, no action button (unlike `Callout`)

### Inputs
- `children`: typically a string paragraph; ReactNode accepted for formatted text

### Events
- None — display only

### Validation
- `children` must be non-empty; empty string renders nothing

### Accessibility
- Rendered as `<blockquote>` if content is a quotation; `<div>` otherwise (consumer uses appropriate element)
- Actually: renders as `<div role="note">` — supplementary, not navigational
- Heading: correct level for page hierarchy
- Not `role="alert"` — not urgent; supplementary information
- WCAG 1.4.3: text meets contrast on all `color` variants

### USWDS Conventions
- Root: `usa-highlight`
- Size modifiers: `usa-highlight--sm`, `usa-highlight--lg`
- Color modifiers: `usa-highlight--primary`, `usa-highlight--secondary`
- Left border: 4–6px solid using color token
- Text: uses `$theme-font-size` scaling

## Test Scenarios (Given/When/Then)

**Scenario: Default render**
- Given: `<Highlight>Applicants must submit forms by June 30, 2025.</Highlight>`
- When: rendered
- Then: text displayed in block with left border; larger than body text

**Scenario: Heading renders**
- Given: `heading="Important deadline"`, `headingLevel={3}`
- When: rendered
- Then: `<h3>Important deadline</h3>` above highlighted text

**Scenario: Large size**
- Given: `size="lg"`
- When: rendered
- Then: `usa-highlight--lg` class; larger font size

**Scenario: Primary color**
- Given: `color="primary"`
- When: rendered
- Then: `usa-highlight--primary` class; primary color left border

**Scenario: No icon or dismiss**
- Given: any Highlight
- When: rendered
- Then: no icon element; no close button in DOM

**Scenario: role="note"**
- Given: Highlight rendered
- When: accessibility tree inspected
- Then: element has `role="note"` (supplementary information)

**Scenario: Text contrast**
- Given: any color variant
- When: contrast measured
- Then: text meets ≥ 4.5:1 against background

## Edge Cases
- `children` as ReactNode with multiple paragraphs: all rendered within block; first paragraph gets large text; others normal body size
- `size="sm"` use case: subtle variation within flowing text; same structure, smaller visual emphasis
