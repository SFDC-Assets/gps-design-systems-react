# OntarioStepIndicator

## User Story

As a user completing a multi-step Ontario government process, I want to see which step I am on and navigate back to previous steps, so that I can track my progress and correct earlier answers if needed.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `currentStep` | `number` | **Yes** | — | 1-based index of the active step |
| `numberOfSteps` | `number` | **Yes** | — | Total number of steps |
| `heading` | `string` | **Yes** | — | Label for the current step |
| `showBackButton` | `boolean` | No | `true` | Whether to render the back button |
| `backButtonUrl` | `string` | No | — | URL for the back button; **sanitized via `sanitizeHref()`** |
| `backButtonLabel` | `string` | No | — | Accessible label for the back button |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `currentStep` through | `it("passes currentStep prop through")` |
| 3 | Passes `numberOfSteps` through | `it("passes numberOfSteps prop through")` |
| 4 | Passes `heading` through | `it("passes heading prop through")` |
| 5 | Passes `language` through | `it("passes language prop through")` |
| 6 | Displays `currentStep` value in the heading area | `it("renders current step number in heading")` |
| 7 | Displays `numberOfSteps` value in the heading area | `it("renders total steps count in heading")` |
| 8 | Renders back button when `showBackButton` is `true` | `it("renders back button when showBackButton is true")` |
| 9 | Does not render back button when `showBackButton` is `false` | `it("does not render back button when showBackButton is false")` |
| 10 | Renders `backButtonLabel` as accessible label on back button | `it("renders backButtonLabel on back button")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `language='fr'` switches UI strings to French | `it("switches UI strings to French when language is fr")` |

### Security

| # | Task | Test(s) |
|---|------|---------|
| 1 | Sanitizes `backButtonUrl` via `sanitizeHref()` — blocks `javascript:` | `it("sanitizes backButtonUrl — blocks javascript:")` |
| 2 | Sanitizes `backButtonUrl` — blocks `data:` | `it("sanitizes backButtonUrl — blocks data:")` |
| 3 | Allows `https:` `backButtonUrl` unchanged | `it("allows https backButtonUrl unchanged")` |
| 4 | Omits `backButtonUrl` when undefined | `it("handles undefined backButtonUrl safely")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations in default state | `it("has no axe accessibility violations")` |
| 2 | Wrapper element has `role="region"` so the step indicator is a navigable landmark | `it("wrapper has role=region as a landmark")` |
| 3 | Current step segment has `aria-current="step"` | `it("current step segment has aria-current=step")` |

## Spec Conformance

- **SEC-2**: `backButtonUrl` is a navigation href that must be sanitized via `sanitizeHref()` before forwarding.
- **WRAP-1**: All non-URL props forwarded unchanged.
