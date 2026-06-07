# PhaseBanner

## Overview
A thin strip displayed directly below the header to communicate the maturity/development phase of a digital service. Helps users understand they are interacting with a service that may still be in development and invites feedback. Sources: GOV.UK Design System, Australia GOLD. Applicable to any of the 11 gov IDO sites during rollout.

## Props API
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `phase` | `'alpha' \| 'beta' \| 'live'` | Yes | — | Service maturity phase |
| `feedbackHref` | `string` | No | — | URL for feedback link (omit to hide link) |
| `feedbackText` | `string` | No | `'your feedback'` | Linked text within the message |
| `message` | `string` | No | — | Custom message text; overrides default phase message |
| `children` | `ReactNode` | No | — | Fully custom message content; takes precedence over message |
| `className` | `string` | No | — | Additional CSS classes |

## Behavior Specifications

### Rendering
- For `phase="alpha"`: tag "ALPHA" + "This is a new service – [feedbackText] will help us to improve it."
- For `phase="beta"`: tag "BETA" + same message
- For `phase="live"`: renders nothing unless `children` or `message` provided
- Tag is rendered as a `<strong>` element styled as a colored badge (alpha=red/orange, beta=blue)
- `feedbackHref` wraps `feedbackText` in an `<a>` tag; if omitted, message renders without a link

### Interactions
- Feedback link is a standard navigation link (no JS required)
- No expand/collapse; strip is always visible when rendered

### States
- **Alpha**: high-visibility orange/red tag
- **Beta**: blue tag
- **Live**: not rendered by default
- **Custom message**: renders with neutral tag or no tag depending on phase

### Accessibility
- Rendered as `<div role="banner">` or a `<p>` inside a `<div>` — does not steal landmark role from the site header
- Tag badge must have sufficient color contrast (≥ 4.5:1 on its background)
- Feedback link must have descriptive accessible name (not just "feedback" — should include context if page title is not adjacent)
- WCAG 2.1 AA compliance for color and focus

### USWDS Conventions
- Root: `usa-phase-banner`
- Tag badge: `usa-tag` with `usa-tag--alpha` or `usa-tag--beta` modifier
- Strip background uses `$theme-color-primary-lighter` tint
- Full-width, contained within the site's max-width grid container

## Test Scenarios (Given/When/Then)

**Scenario: Alpha phase default**
- Given: `<PhaseBanner phase="alpha" feedbackHref="/feedback" />`
- When: rendered
- Then: "ALPHA" tag visible; default message with "your feedback" as a link to "/feedback"

**Scenario: Beta phase**
- Given: `<PhaseBanner phase="beta" feedbackHref="/feedback" feedbackText="feedback" />`
- When: rendered
- Then: "BETA" tag; message with "feedback" as linked text

**Scenario: Live phase — hidden**
- Given: `<PhaseBanner phase="live" />`
- When: rendered
- Then: nothing is rendered (null output)

**Scenario: Live phase with children**
- Given: `<PhaseBanner phase="live"><p>Service is fully live.</p></PhaseBanner>`
- When: rendered
- Then: strip renders with custom children content

**Scenario: No feedback link**
- Given: `<PhaseBanner phase="beta" />` (no feedbackHref)
- When: rendered
- Then: message renders without a link; "your feedback" is plain text

**Scenario: Custom message**
- Given: `<PhaseBanner phase="alpha" message="This feature is experimental." />`
- When: rendered
- Then: "ALPHA" tag + custom message; no default feedback copy

**Scenario: Feedback link is keyboard navigable**
- Given: PhaseBanner rendered with feedbackHref
- When: user tabs to feedback link and presses Enter
- Then: navigation to feedbackHref occurs

**Scenario: Tag contrast**
- Given: any phase banner rendered
- When: color contrast is measured on the tag badge
- Then: foreground/background contrast ratio ≥ 4.5:1

## Edge Cases
- `children` and `message` both provided: `children` takes precedence
- Very long custom message should wrap gracefully without breaking the tag badge
- Should not render an empty `<div>` when phase is 'live' and no content — return null
