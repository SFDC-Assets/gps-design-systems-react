# OntarioLoadingIndicator

## User Story

As a user waiting for an asynchronous operation to complete in an Ontario government application, I want to see a clear loading indicator so that I know the system is working and have not been left in an ambiguous state.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `isLoading` | `boolean` | **Yes** | — | Whether the indicator is visible |
| `type` | `'page' \| 'inline'` | **Yes** | — | Full-page overlay vs. inline spinner |
| `message` | `string` | No | — | Accessible loading message |
| `fullScreenOverlay` | `boolean` | No | `false` | Render as full-screen overlay (page type only) |
| `language` | `'en' \| 'fr'` | No | `'en'` | UI translation language |

## Task List

### Rendering

| # | Task | Test(s) |
|---|------|---------|
| 1 | Renders without crashing with required props | `it("renders without crashing")` |
| 2 | Passes `isLoading` through | `it("passes isLoading prop through")` |
| 3 | Passes `type` through | `it("passes type prop through")` |
| 4 | Passes `message` through | `it("passes message prop through")` |
| 5 | Passes `language` through | `it("passes language prop through")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations when visible (`isLoading=true`) | `it("has no axe violations when loading")` |
| 2 | No axe violations when hidden (`isLoading=false`) | `it("has no axe violations when not loading")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
