# OntarioLoadingIndicator

## User Story

As a user waiting for an asynchronous operation to complete in an Ontario government application, I want to see a clear loading indicator so that I know the system is working and have not been left in an ambiguous state.

## Props

| Prop | Type | Required | Default | Notes |
|------|------|----------|---------|-------|
| `isLoading` | `boolean` | No | `true` | Whether the indicator is visible; upstream renders visibly when omitted |
| `type` | `'page' \| 'inline'` | No | `'page'` | Full-page overlay vs. inline spinner; upstream renders overlay when omitted |
| `message` | `string` | No | `'Loading'` | Accessible loading message; upstream renders literal "Loading" text when omitted |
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
| 6 | Renders nothing (or is hidden) when `isLoading=false` | `it("renders nothing when isLoading is false")` |
| 7 | Renders the indicator when `isLoading=true` | `it("renders the indicator when isLoading is true")` |
| 8 | Renders the `message` text in the DOM when provided | `it("renders message text content when message prop is provided")` |
| 9 | Does not render a message element when `message` is omitted | `it("does not render message element when message prop is omitted")` |
| 10 | Unmounting while `isLoading=true` does not throw | `it("unmounting while loading does not throw")` |
| 11 | Unmounting while `isLoading=false` does not throw | `it("unmounting while not loading does not throw")` |
| 12 | Renders without crashing when no props are provided (all props are optional at runtime) | `it("renders without crashing when no props are passed")` |

### Props

| # | Task | Test(s) |
|---|------|---------|
| 1 | `language` defaults to `'en'` when omitted | `it("language defaults to en when not provided")` |
| 2 | `fullScreenOverlay` defaults to `false` when omitted | `it("fullScreenOverlay defaults to false when not provided")` |
| 3 | `fullScreenOverlay=true` is ignored (or handled gracefully) when `type='inline'` | `it("fullScreenOverlay has no effect on inline type")` |
| 4 | `isLoading` defaults to `true` (visible) when omitted — upstream renders the overlay with no props | `it("isLoading defaults to true when not provided")` |
| 5 | `message` defaults to the literal string `'Loading'` when omitted | `it("message defaults to Loading text when not provided")` |
| 6 | `type` defaults to page-overlay behaviour when omitted | `it("type defaults to page overlay when not provided")` |

### Accessibility

| # | Task | Test(s) |
|---|------|---------|
| 1 | No axe violations when visible (`isLoading=true`) | `it("has no axe violations when loading")` |
| 2 | No axe violations when hidden (`isLoading=false`) | `it("has no axe violations when not loading")` |
| 3 | Live region uses `aria-live="assertive"` (not polite) so AT announces loading state immediately | `it("has aria-live assertive on the overlay container")` |
| 4 | `aria-busy="true"` is set on the overlay container when `isLoading=true` | `it("sets aria-busy true on the container when loading")` |
| 5 | `aria-busy` is absent or `false` when `isLoading=false` | `it("aria-busy is false or absent when not loading")` |
| 6 | `aria-label` or `aria-labelledby` is present on the live region | `it("live region has an accessible label")` |
| 7 | Page-type overlay does not steal focus from the trigger element | `it("page overlay does not move focus away from the previously focused element")` |
| 8 | Focus is restored to the previously focused element when `isLoading` transitions from `true` to `false` (page overlay) | `it("restores focus to trigger element when loading completes for page type")` |
| 9 | The overlay container carries both `role="alert"` and `aria-live="assertive"` simultaneously, as the upstream component sets both | `it("overlay has role alert and aria-live assertive together")` |

## Spec Conformance

- **WRAP-1**: Pass-through wrapper. No URL or HTML props — no sanitization required.
