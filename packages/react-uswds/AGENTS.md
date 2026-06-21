# AGENTS.md — packages/react-uswds

See the [root AGENTS.md](../../AGENTS.md) for full context. This file adds USWDS-package-specific rules.

## What this package is

The USWDS 3.x design system implementation. Contains:
- React components (`src/components/`) — 59 USWDS UI primitives
- Context, hooks, and i18n (`src/context/`, `src/hooks/`, `src/i18n/`, `src/locales/`)
- Security utilities (`src/utils/`) — `safeHtml`, `sanitizeHref`, `formUtils`
- Apex controllers (`main/default/classes/`) — `AppConfigController`, `CaseController`, `ContactController`, `ApexFrontdoorService`
- Network metadata (`main/default/networks/`)

**Gateway, config, wizard, and pubsub infrastructure live in `packages/react-bridge/`, not here.**

## Test commands

```bash
npm run test --workspace=packages/react-uswds         # unit tests (src/**/__tests__/)
npm run test:coverage --workspace=packages/react-uswds # must maintain 80% thresholds
npm run build --workspace=packages/react-uswds        # tsup build -> dist/
```

## Adding a new component

1. Create `src/components/<ComponentName>/<ComponentName>.tsx` and `index.ts`
2. Export from `src/index.ts` (main barrel) — or `src/agentforce.ts` if Salesforce-product-specific
3. Add tests to `src/components/<ComponentName>/__tests__/<ComponentName>.test.tsx`
4. Add a SPEC.md in the component directory documenting the public contract
5. Add an E2E fixture page in `e2e/fixtures/src/pages/<ComponentName>Page.tsx` and route it in `e2e/fixtures/src/main.tsx`
6. Add an E2E spec in `e2e/tests/<componentname>.spec.ts`

## Barrel export rules

- **`src/index.ts`** — USWDS components, hooks, context, form utilities, sanitization. No `@salesforce/agentforce-conversation-client` imports.
- **`src/agentforce.ts`** — `AgentforceWidget` only. Importing from this sub-path (`@sfgps-ds/react-uswds/agentforce`) requires `@salesforce/agentforce-conversation-client` as a peer.

Never re-add `AgentforceWidget` to the main barrel. It pulls in the ACC SDK for every consumer regardless of whether they use Agentforce.

## Security constraints

- All rich HTML from LWC props must go through `safeHtml()` before rendering as raw markup.
- All `<a href>` values must go through `sanitizeHref()`.
- The `afterSanitizeAttributes` hook in `safeHtml.ts` removes `data:` URIs — do not remove or restructure `getPurifier()` without running the full `safeHtml.test.ts` suite, including the SEC-1D test.

## dompurify is a peer dependency

Do not add `dompurify` back to `dependencies`. It is a `peerDependency` and is externalized in `tsup.config.ts`. Consumers that use rich HTML components must install it themselves.

## i18n pattern

Replace hardcoded UI strings (aria-labels, validation messages, button text) with `t('namespace.key')` using the `useI18n()` hook. Add English strings to `src/locales/en.json`. Use the prop-override pattern: `propValue ?? t('key')` so callers can always pass their own string.

Every component with i18n strings needs an `__tests__/<ComponentName>.i18n.test.tsx` that verifies translated strings render and prop overrides win.
