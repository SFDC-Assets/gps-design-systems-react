# AGENTS.md — GPS Design Systems React Monorepo

This file tells AI coding agents how to work in this repository. Read it before making any changes.

---

## Repo structure

```
packages/
  react-bridge/          ← Platform infrastructure (design-system-agnostic)
    src/
      gateway/           GatewayProvider, useGatewayQuery/Mutation, MockGateway,
                         LwcCallbackGateway, GraphQLGateway, types
      config/            AppConfigProvider, useConfig, useFeatureFlag
      wizard/            createWizardStore (Zustand), useWizardStep (RHF + Zod)
      pubsub/            usePlatformEvent (Platform Events / CDC)
      utils/             stripProxy
    main/default/lwc/    LWC host components: sfGpsDsReactMount, lwcReactConfigLoader,
                         lwcConfigUtils, lwcEmpBridge

  react-uswds/           ← USWDS design system package (@sfgps-ds/react-uswds)
    src/
      components/        59 React components (USWDS 3.x)
      context/           SfGpsDsUsGovContext / Provider / useAssets
      hooks/             useUniqueId, useAssets, useAccStyleTokens, useI18n
      utils/             safeHtml, sanitizeHref, formUtils
      i18n/              react-i18next integration
      locales/           en.json and other locale bundles
    main/default/
      classes/           Apex controllers: AppConfigController, CaseController,
                         ContactController, ApexFrontdoorService
      networks/          Experience Cloud network metadata

  gov-components/        ← Government-specific components (@gov-ido/gov-components)
    src/
      components/        83 gov-specific React components

  react-ontario/         ← Ontario Design System package (@sfgps-ds/react-ontario)
    src/
      context/           OntarioContext.tsx (OntarioProvider — calls setAssetPath)
      utils/             shared utilities
      components/        33 ODS wrappers (Stencil web components)

docs/                    All documentation — platform guides and design-system guides
e2e/                     Playwright tests against local Vite fixture (no org required)
showcase/                UIBundle showcase app for Salesforce React Experience Cloud
apps/component-lab/      Local dev fixture — 135 component pages
examples/                Reference app implementations for PS teams
scripts/                 Utility scripts
```

**Package boundary rule:** `react-bridge` has zero imports from `react-uswds` or `gov-components`. It is platform infrastructure only. If code requires a design-system import, it belongs in that design-system package, not here.

---

## Commands

### Install
```bash
npm ci                        # install from lockfile
```

### Build
```bash
npm run build                 # build all packages (tsup for react-uswds)
npm run build --workspace=packages/react-uswds
```

### Test
```bash
npm run test --workspaces --if-present                       # all packages
npm run test --workspace=packages/react-uswds                # USWDS unit tests
npm run test --workspace=packages/react-bridge               # bridge unit tests
npm run test --workspace=packages/gov-components             # gov-components unit tests
npm run test --workspace=packages/react-ontario              # Ontario unit tests
npm run test:coverage --workspace=packages/react-uswds       # with coverage thresholds
```

### Lint & format
```bash
npm run lint                  # ESLint across all packages
npm run format:check          # Prettier dry-run
npm run format                # Prettier write
```

### E2E (local fixture — no org required)
```bash
npm run e2e                   # run against local Vite fixture
npm run e2e:ui                # Playwright interactive UI
npm run dev                   # start local Vite dev server (port 4173)
```

### Deploy to Salesforce
```bash
sf project deploy start --source-dir showcase/main/default/uiBundles --target-org BUILD
sf org open --target-org BUILD
```

---

## Key architectural constraints

### React component rules
- React components never import `@salesforce/` modules — those are resolved at LWC compile time and are unavailable in React context.
- All form components are controlled inputs: the parent owns the value and passes it via props.
- Use `useId()` for stable, SSR-safe unique IDs. It is deterministic, Concurrent-Mode-safe, and collision-free.

### Security rules
- Never call `DOMPurify(window)` at module evaluation time. Initialize lazily on first use.
- Never use `document.activeElement` for focus management in components. Pass trigger elements explicitly.
- Never use `relatedTarget.closest(...)` in blur handlers. Use a boolean ref flag instead.
- Use `queueMicrotask`, not `setTimeout`, for post-render focus moves.

### Import rules
- Import `@salesforce/agentforce-conversation-client` only from `src/agentforce.ts`, never from `src/index.ts`
- Never import `@salesforce/apex/*`, `@salesforce/label/*`, `@salesforce/schema/*`, `@salesforce/user/*`, `@salesforce/client/*`, `@salesforce/featureFlag/*`, `@salesforce/customPermission/*`, `@salesforce/resourceUrl/*`, or `@salesforce/messageChannel/*` in any React source file — these are LWC compile-time virtual modules and cannot be resolved by npm or any bundler. ESLint rule SB-1 enforces this as a build error.
- Never import `@sfgps-ds/react-uswds`, `@gov-ido/gov-components`, or `@sfgps-ds/react-ontario` from any file in `packages/react-bridge/`. ESLint rule PB-1 enforces this.
- Never use `JSON.parse(JSON.stringify(` in `packages/react-bridge/`. Use `stripProxy()` instead. ESLint rule SER-2 enforces this.

---

## What to do / what not to do

### Do
- Add new USWDS React components under `packages/react-uswds/src/components/<ComponentName>/`
- Export new public components from `packages/react-uswds/src/index.ts`
- Export Agentforce-specific components from `packages/react-uswds/src/agentforce.ts` (not the main barrel)
- Add platform-agnostic infrastructure (gateways, stores, hooks) to `packages/react-bridge/src/`
- Add gov-specific components under `packages/gov-components/src/components/<ComponentName>/`
- Add Ontario Design System components under `packages/react-ontario/src/components/<ComponentName>/`
- Write Vitest tests alongside source in `src/**/__tests__/`
- Write E2E tests in `e2e/tests/`

### Do not
- Import `@salesforce/agentforce-conversation-client` from the main barrel (`index.ts`) — it belongs in `agentforce.ts` only
- Import `@salesforce/` LWC virtual modules (`@salesforce/apex/*`, `@salesforce/label/*`, etc.) in any React file — LWC compile-time modules; use the gateway abstraction instead (ESLint SB-1)
- Import `@sfgps-ds/react-uswds`, `@gov-ido/gov-components`, or `@sfgps-ds/react-ontario` from `packages/react-bridge/` — bridge is design-system-agnostic (ESLint PB-1)
- Use `JSON.parse(JSON.stringify(` for LWC→React data crossing — use `stripProxy()` instead (ESLint SER-2)
- Call `DOMPurify(window)` at module evaluation time
- Use `document.activeElement` for focus management in React components
- Add `dompurify` back to `dependencies` in `react-uswds` — it is a `peerDependency` and externalized from the tsup bundle

---

## Known pre-existing issues
- `safeHtml.test.ts` — all tests pass. If test `[SEC-1D]` regresses, the fix is the `afterSanitizeAttributes` hook in `getPurifier()` inside `src/utils/safeHtml.ts`.
- `OntarioSummaryList` — upstream `@ongov/ontario-design-system-component-library-react` does not yet export `OntarioSummaryList`; 2 import tests in `packages/react-ontario` skip until the upstream ships the symbol.

---

## Ontario Design System (ODS) package architecture

The `packages/react-ontario/` package wraps Stencil web components from `@ongov/ontario-design-system-component-library-react`.

Key constraints:
- **Shadow DOM rendering** — ODS components render inside shadow DOM. Playwright axe tests must use `disableRules` for shadow DOM label/list issues (upstream ODS behavior, not a local bug).
- **OntarioProvider** — must wrap the component tree before any ODS component renders. It calls `setAssetPath` from `@stencil/core/loader` so Stencil can resolve icon and font assets at runtime. Never render ODS components outside an `OntarioProvider`.
- **JSON prop sanitization** — ODS components accept complex props as JSON strings (arrays, objects). Use `useMemo` keyed on individual primitive values, not on the full props object, to avoid unnecessary re-serializations and infinite render loops.
- **Package boundary** — `@sfgps-ds/react-ontario` is a design-system package; it must not be imported from `packages/react-bridge/` (ESLint PB-1).

---

## Testing philosophy
- Unit tests live in `src/**/__tests__/` and must run in Node/jsdom without a Salesforce org.
- E2E tests in `e2e/` run against a local Vite fixture. They do not require a Salesforce org.
- Coverage thresholds are enforced at 80% for `react-uswds`. Do not lower them.
