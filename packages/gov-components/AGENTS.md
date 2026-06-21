# AGENTS.md — packages/gov-components

See the [root AGENTS.md](../../AGENTS.md) for full context. This file adds gov-components-specific rules.

## What this package is

Government-specific React components that complement the USWDS primitives in `react-uswds`. Published as `@gov-ido/gov-components`. Contains 83 components organized around government service patterns (case management, civic navigation, program enrollment, accessibility panels, etc.).

Same structure as `react-uswds`:
- `src/components/` — 83 government-specific components
- `src/context/` — `GovI18nProvider`
- `src/hooks/` — shared hooks
- `src/i18n/` — react-i18next integration
- `src/locales/` — locale bundles
- `src/utils/` — shared utilities
- `src/index.ts` — barrel export

## Test commands

```bash
npm run test --workspace=packages/gov-components         # unit tests
npm run test:coverage --workspace=packages/gov-components
npm run build --workspace=packages/gov-components
```

## Adding a new component

1. Create `src/components/<ComponentName>/<ComponentName>.tsx` and `index.ts`
2. Export from `src/index.ts`
3. Add tests to `src/components/<ComponentName>/__tests__/<ComponentName>.test.tsx` — include a vitest-axe accessibility assertion
4. Add a SPEC.md in the component directory documenting the public prop contract

## Import rules

- May import from `@sfgps-ds/react-uswds` for USWDS primitives (Banner, Button, Alert, etc.)
- Must NOT import from `packages/react-bridge/` — no gateway or config coupling in this package
- Follow the same `safeHtml` / `sanitizeHref` security rules as `react-uswds`
