# AGENTS.md — packages/react-bridge

See the [root AGENTS.md](../../AGENTS.md) for full context. This file adds bridge-specific rules.

## What this package is

Platform infrastructure. Design-system-agnostic. Exports:

**Gateway layer** — abstracts how React talks to the Salesforce backend:
- `GatewayProvider` / `useGateway` — injects a Gateway instance into the component tree
- `useGatewayQuery(key, resource, params?)` — TanStack Query wrapper for `gateway.get()`; re-fetches when `key` changes
- `useGatewayMutation(resource, method?, idField?)` — TanStack Query wrapper for post/patch/delete; includes in-flight double-submit guard
- `MockGateway` — in-memory implementation for tests and local dev; `.on('resource.method', handler)` fluent API
- `createLwcCallbackGateway(dispatch)` — production impl that routes calls to Apex `@AuraEnabled` methods via the LWC host
- `createGraphQLGateway(routes)` — production impl backed by `@salesforce/sdk-data` GraphQL API
- `relayEdges(connection)` / `sfValue(field)` — helpers for unwrapping Salesforce GraphQL response shapes

**Config layer** — typed org/user context from Apex Custom Metadata:
- `AppConfigProvider` — Zod-validates the config object from the LWC host; safe defaults in production
- `useConfig()` — returns `{ orgId, userId, userLocale, isProduction, featureFlags, agentforceAgentId }`
- `useFeatureFlag(flag)` — returns `boolean`; defaults to `false` for absent or undefined flags

**Wizard layer** — multi-step form state (Zustand + React Hook Form + Zod):
- `createWizardStore<T>(initialPayload)` — factory that creates a typed Zustand store; call at module scope, never inside a component
- `useWizardStep({ schema, storePayload, updatePayload, onNext })` — wires RHF + zodResolver to one step; reads `defaultValues` from store (preserves back-navigation); only calls `updatePayload` + `onNext` when Zod passes

**Pub/Sub layer** — Platform Events and Change Data Capture:
- `usePlatformEvent<T>({ envelope, channel, onEvent })` — reads the `__emp__` prop pushed by `lwcEmpBridge` via `_setReactProps`; deduplicates by `replayId`; ignores envelopes from other channels
- `EmpEnvelope<T>` — type matching the `lightning/empApi` subscribe() message shape

**LWC host components** (`main/default/lwc/`):
- `sfGpsDsReactMount` — owns the `lwc:dom="manual"` div; mounts React via `ReactDOM.createRoot`
- `lwcReactConfigLoader` — abstract base class; coordinates `loadScript`/`@wire(getConfig)` with React lifecycle; provides `_dispatch()` and `_setReactProps()` to subclasses
- `lwcConfigUtils` — pure JS utilities: `stripProxy`, `normalizeApexError`, `createFrontdoorScheduler`
- `lwcEmpBridge` — utility class (not a visual component); subscribes to `lightning/empApi` channels and forwards raw envelopes to React via `_setReactProps({ __emp__: envelope })`

**Utils:**
- `stripProxy(value)` — serialize `@salesforce/sdk-data` proxy membranes; required for any data crossing the LWC→React boundary

## Hard rules

**This package must have zero imports from `@sfgps-ds/react-uswds`, `@gov-ido/gov-components`, or any design-system package.**

Choosing where to add new code:
- Pure platform logic with no React/LWC imports → `lwcConfigUtils.js`
- React hook or context that is design-system-agnostic → `packages/react-bridge/src/`
- New abstract getter for design-system subclasses → abstract getter on `lwcReactConfigLoader` that throws when not implemented
- USWDS-specific component or hook → `packages/react-uswds/`
- Gov-specific component → `packages/gov-components/`

## Test commands

```bash
npm run test --workspace=packages/react-bridge     # runs src/**/__tests__/**
npm run test:watch --workspace=packages/react-bridge
```

Tests run in jsdom. `lightning/empApi` is aliased to `__mocks__/empApiMock.js`. `@salesforce/sdk-data` is aliased to `__mocks__/sdkDataMock.js`. LWC class code cannot be imported — use the harness pattern in `bridgeLifecycle.test.ts`.

## Key invariants

**`queryKey` must include all params that affect the response.** `useGatewayQuery(['contacts', accountId], 'contacts', { accountId })` — if `accountId` changes but the key stays `['contacts']`, TanStack will not refetch. The key controls cache identity; the params are forwarded to `gateway.get()` for the fetch itself.

**`createWizardStore` at module scope, not inside a component.** A store created inside a component is recreated on every render, losing all accumulated payload. Create it once at the top level of the file that exports it.

**`usePlatformEvent` channel must exactly match the empApi channel string.** `/event/CaseUpdate__e` and `/data/CaseChangeEvent` are different channels. The hook silently ignores envelopes whose `envelope.channel` does not match the `channel` option — this is intentional (a single `__emp__` prop carries all subscriptions).

**`stripProxy` is the only safe serializer** for data crossing the LWC→React boundary. `JSON.parse(JSON.stringify())` silently destroys `Map`/`Set`, converts `BigInt` to a throw, and mangles `Date`. See `lwcConfigUtils.js` and `src/utils/stripProxy.ts`.

## Adding a new abstract getter

If you need `lwcReactConfigLoader` to accept a new design-system-specific value (e.g. a second stylesheet path), add an abstract getter that throws when not implemented:

```js
// lwcReactConfigLoader.js
get _myNewGetter() {
  throw new Error('lwcReactConfigLoader: _myNewGetter not implemented — override in subclass');
}
```

Forgetting this step causes a runtime throw before React mounts.
