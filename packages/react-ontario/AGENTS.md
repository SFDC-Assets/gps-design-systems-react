# AGENTS.md — packages/react-ontario

See the [root AGENTS.md](../../AGENTS.md) for full context. This file adds Ontario-package-specific rules.

## What this package is

The Ontario Government Design System implementation. Contains:
- React wrappers (`src/components/`) — 33 Stencil web component wrappers around `@ongov/ontario-design-system-component-library-react`
- Provider and context (`src/context/`) — `OntarioProvider`, which calls `setAssetPath` inside `useEffect`
- Shared utilities (`src/utils/`) — re-uses `safeHtml`, `sanitizeHref` from the monorepo security layer

**Gateway, config, wizard, and pubsub infrastructure live in `packages/react-bridge/`, not here.**

## Test commands

```bash
npm run build --workspace=packages/react-ontario          # tsup build -> dist/
npm run test --workspace=packages/react-ontario           # unit tests (src/**/__tests__/)
npm run test:coverage --workspace=packages/react-ontario  # with coverage
npm run e2e:showcase:ontario                              # Playwright showcase suite (278 tests)
```

## Component list (33)

OntarioAccordion, OntarioAside, OntarioBackToTop, OntarioBadge, OntarioBlockquote, OntarioButton,
OntarioCallout, OntarioCard, OntarioCardCollection, OntarioCheckboxes, OntarioCriticalAlert,
OntarioDateInput, OntarioDropdownList, OntarioFieldset, OntarioFooter, OntarioFormContainer,
OntarioHeader, OntarioHeaderMenuTabs, OntarioHeaderOverflowMenu, OntarioHintExpander,
OntarioHintText, OntarioInput, OntarioLanguageToggle, OntarioLoadingIndicator, OntarioPageAlert,
OntarioRadioButtons, OntarioSearchBox, OntarioStepIndicator, OntarioSummaryList, OntarioTable,
OntarioTask, OntarioTaskList, OntarioTextarea

## Adding a new Ontario component wrapper

1. Create `src/components/<OntarioName>/` directory with `<OntarioName>.tsx` and `index.ts`
2. Check ODS props for href-accepting props — wrap them with `sanitizeHref()`
3. Check for HTML content props — wrap them with `safeHtml()` (backed by DOMPurify)
4. Wrap all sanitization calls in `useMemo` keyed on the specific prop value (not the full props object)
5. Add to `src/index.ts` barrel export
6. Create a showcase page in `showcase/.../src/pages/ontario/<OntarioName>Page.tsx`
7. Add the route in the showcase router
8. Add a nav entry in the showcase nav
9. Write a Playwright spec in `e2e/tests/showcase/ontario/<ontarioname>.spec.ts`

## Provider requirement

Every consumer tree must be wrapped in `<OntarioProvider assetsBasePath="...">`. The provider calls
`setAssetPath(assetsBasePath)` inside `useEffect([assetsBasePath])`. This defers the call until after
mount — it must never be called at module evaluation time (LWS safety; same pattern as lazy DOMPurify
init in `react-uswds`).

## CSS

```ts
import "@sfgps-ds/react-ontario/dist/styles.css";
```

The build copies `ontario-theme.min.css` into `dist/` at build time. Consumers must include this
import; it is not injected automatically.

## React version

React 19 is required — it is an ODS peer dependency. Do not lower the peer dep range.

## Security constraints

- All `<a href>` values must go through `sanitizeHref()`.
- All rich HTML content props must go through `safeHtml()` before rendering as raw markup.
- All sanitization must be wrapped in `useMemo` keyed on the individual prop value so it does not
  recompute on every unrelated render.

## Shadow DOM / axe false positives

ODS Stencil components render inside shadow DOM. The following axe rules may fire as false positives
because Stencil separates labels and inputs across the shadow boundary — these are upstream ODS
issues, not bugs in our wrappers:

- `label`
- `list`
- `listitem`
- `aria-allowed-role`
- `aria-required-children`

Suppress these in component tests with `disableRules`. Do not attempt to fix them in the wrapper
layer.

## Brand tokens

| Token | Value |
|---|---|
| Primary link blue | `#0066CC` |
| Focus ring | `#009ADB` |
| Body font | "Raleway Modified" / "Open Sans" |
| Heading font | "Raleway" |

Playwright showcase tests assert these token values. Do not change them without updating the specs.

## E2E showcase tests

`npm run e2e:showcase:ontario` runs 278 tests covering brand tokens, accessibility, and component
behavior. Three live Experience Cloud integration tests are skipped unless the environment variable
`ONTARIO_LIVE_URL` is set.

## Known pre-existing issue — OntarioSummaryList

`@ongov/ontario-design-system-component-library-react` does not yet export `OntarioSummaryList`.
Our wrapper exists but **2 import tests deliberately fail** until the upstream package ships the
symbol. Do not treat these failures as regressions; they are expected and tracked. When the upstream
ships the export, remove the skip annotations and verify that both tests pass.

## Package boundary rule PB-1

`packages/react-bridge/` must NOT import from `@sfgps-ds/react-ontario`. The bridge is
design-system-agnostic. ESLint rule PB-1 enforces this as a build error.
