# React Developer Guide — Building Features on Salesforce

This guide is for React developers who know React, TypeScript, TanStack Query, and Zod — and have never used Salesforce. You do not need a Salesforce org to read this guide, run your component locally, or write tests. The goal is to let you build a full feature using the infrastructure that's already here without touching a single Salesforce tool.

---

## 1. Mental Model

The hardest part of working in this codebase is not the code — it's translating Salesforce vocabulary into React vocabulary. Here's the full glossary up front.

| Salesforce term | React equivalent | The key difference |
|---|---|---|
| **Custom Metadata (`AppConfig__mdt`)** | Environment variables / feature flags | Stored in the Salesforce platform, not a `.env` file. Changed by ops in Salesforce Setup, not by editing code. |
| **`GatewayRoute__mdt`** | Backend routing table | Admin-configurable CMT records that map resource names to Apex controllers or GraphQL queries. No code deploy needed to swap backends. |
| **Apex controller** | A REST API endpoint | Runs on the Salesforce server. Think of it as an Express route handler, except it speaks the Salesforce ORM instead of SQL. |
| **`@salesforce/sdk-data`** | Apollo Client | Salesforce's native GraphQL SDK — handles auth and session inside a UIBundle automatically. No endpoint URL to configure. |
| **Named Credential** | `process.env.API_URL` managed by ops | A server-side pointer to an external API endpoint. The ops team configures it in Salesforce Setup; the Apex controller uses it by name. You never see the URL. |
| **UIBundle** | A Vite-built React SPA | Deploys to Salesforce via `sf project deploy`; surfaces in App Launcher. No Experience Builder — admin config uses Custom Metadata instead. |

### The runtime boundary

In production your React bundle runs inside an LWC component on a Salesforce page. The LWC host hands your app two things:

1. A **config object** (from Apex reading Custom Metadata records) — consumed via `useConfig()` and `useFeatureFlag()`.
2. A **gateway instance** — consumed via `useGatewayQuery()` and `useGatewayMutation()`. In production this is either `LwcCallbackGateway` (Apex-backed) or `GraphQLGateway` (Salesforce GraphQL API-backed), depending on which the LWC host constructs. Your component cannot tell the difference.

In local development and tests, the mock implementations replace both. Your component code is identical in both environments. That's the whole design.

---

## 2. Configuration with `useConfig()` and `useFeatureFlag()`

### The mapping

In a normal React/Vite app you'd do this:

```ts
// ❌ Don't do this in this codebase
const apiUrl = import.meta.env.VITE_API_URL;
const showNewDashboard = import.meta.env.VITE_ENABLE_NEW_DASHBOARD === 'true';
```

In this codebase, config lives in Salesforce Custom Metadata records. The Apex controller (`AppConfigController`) reads those records at runtime and returns a plain object. The LWC host passes that object to `AppConfigProvider`, which validates it with Zod and puts it in context. You read it like this:

```ts
// ✅ Do this
import { useConfig, useFeatureFlag } from '../config/AppConfigProvider';

function MyComponent() {
  const { orgId, userLocale } = useConfig();
  const showNewDashboard = useFeatureFlag('newDashboard');

  return (
    <div>
      {showNewDashboard && <NewDashboard />}
      <p>Locale: {userLocale}</p>
    </div>
  );
}
```

### The `AppConfig` type

The full validated shape is:

```ts
// src/config/AppConfigProvider.tsx
export type AppConfig = {
  /** Salesforce org ID — 18-character string starting with '00D'. Read-only. */
  orgId: string;
  /** Current user's Salesforce user ID — 18-character string starting with '005'. */
  userId: string;
  /** IETF locale string, e.g. 'en-US'. Defaults to 'en-US' when not set. */
  userLocale: string;
  /** True when running in a production org. False in sandbox or scratch orgs. */
  isProduction: boolean;
  /** Key/value map of feature flags. Values are always boolean. Defaults to {}. */
  featureFlags: Record<string, boolean>;
  /** Agentforce agent ID when the Agentforce widget is enabled, otherwise null. */
  agentforceAgentId: string | null;
};
```

All fields except `orgId` and `userId` have safe defaults (see `AppConfigSchema` in `src/config/AppConfigProvider.tsx`). If the config object from the LWC host is missing optional fields, `AppConfigProvider` fills in the defaults via Zod's `.default()`. If required fields like `orgId` or `userId` are missing in a non-production build, the provider throws immediately so you see the error at mount time rather than getting a silent `undefined`.

### Setting up the provider in a fixture or test

Pass a raw config object — the same shape the Apex controller would return — and `AppConfigProvider` handles validation:

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppConfigProvider } from '../config/AppConfigProvider';
import { GatewayProvider } from '../gateway/GatewayProvider';
import { MockGateway } from '../gateway/MockGateway';

const gateway = new MockGateway();
const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
});

function makeFixture({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      <AppConfigProvider config={{
        orgId: '00D_DEV_0000001',
        userId: '005_DEV_0000001',
        userLocale: 'en-US',
        isProduction: false,
        featureFlags: { newDashboard: true, betaSearch: false },
        agentforceAgentId: null,
      }}>
        <GatewayProvider gateway={gateway}>
          {children}
        </GatewayProvider>
      </AppConfigProvider>
    </QueryClientProvider>
  );
}
```

### Using the mock in local dev — no Salesforce org needed

The file `src/config/__mocks__/AppConfigProvider.tsx` exports identical hooks (`useConfig`, `useFeatureFlag`) that return a hardcoded `mockConfig` object with no context lookup. Import the mock directly in any component harness or Storybook story:

```tsx
// ✅ Do this for local dev fixtures and Storybook stories
import { AppConfigProvider, mockConfig } from '../config/__mocks__/AppConfigProvider';
```

The `mockConfig` object is:

```ts
export const mockConfig: AppConfig = {
  orgId: '00D_MOCK_0000001',
  userId: '005_MOCK_0000001',
  userLocale: 'en-US',
  isProduction: false,
  featureFlags: {
    newDashboard: true,
    betaSearch: false,
  },
  agentforceAgentId: null,
};
```

To toggle a feature flag locally, edit `mockConfig.featureFlags` in that file, or override the value directly in your component's fixture wrapper.

### Deploying a feature flag change in production

This is the part that surprises React developers: **you do not change any code to flip a feature flag in production.**

A feature flag is a `AppConfig__mdt` Custom Metadata record in Salesforce with `IsFeatureFlag__c = true`. An ops team member (or you, with access to the org) goes to **Salesforce Setup → Custom Metadata Types → AppConfig → Manage Records**, finds the record for the flag, and toggles the `Value__c` field from `false` to `true`. The next page load reads the new value. No deploy, no code review, no CI pipeline.

The complete path from that UI change to your component:

```
Salesforce Setup (ops changes Value__c)
  → AppConfigController.getConfig() reads AppConfig__mdt
    → LWC host receives config map
      → AppConfigProvider validates with Zod
        → useFeatureFlag('newDashboard') returns true
```

---

## 3. Data Fetching with `useGatewayQuery()` and `useGatewayMutation()`

Think of this as **TanStack Query where the server is Salesforce instead of a REST API.**

The `GatewayProvider` wraps TanStack Query's `useQuery` and `useMutation` in thin helpers that route calls through whichever `Gateway` instance was provided at the root. In production that's `LwcCallbackGateway`, which delegates to an Apex controller. In tests it's `MockGateway`, which runs in-memory.

### Fetching data — `useGatewayQuery()`

A normal TanStack Query call looks like this:

```ts
// What you'd write fetching from a REST API
const { data, isLoading, error } = useQuery(
  ['contacts', accountId],
  () => fetch(`/api/contacts?accountId=${accountId}`).then(r => r.json())
);
```

With `useGatewayQuery()`, drop the fetch function. The gateway provides it:

```ts
// ✅ Do this — no fetch, no URL, no import of anything Salesforce-specific
import { useGatewayQuery } from '../gateway/GatewayProvider';

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  title: string;
}

function ContactList({ accountId }: { accountId: string }) {
  const { data, isLoading, isError, error } = useGatewayQuery<Contact[]>(
    ['contacts', accountId],  // TanStack Query cache key — same rules as useQuery
    'contacts',               // resource name — maps to the Apex controller on the server
    { accountId }             // params — passed as-is to the Apex method
  );

  if (isLoading) return <p>Loading contacts...</p>;
  if (isError) return <p>Failed to load: {(error as GatewayError).message}</p>;

  return (
    <ul>
      {data?.map(contact => (
        <li key={contact.id}>{contact.name} — {contact.email}</li>
      ))}
    </ul>
  );
}
```

The signature is:

```ts
function useGatewayQuery<T>(
  key: QueryKey,         // TanStack Query cache key
  resource: string,      // which Apex controller endpoint to call
  params?: Record<string, unknown>  // query parameters
): UseQueryResult<T>
```

The return value is exactly `UseQueryResult<T>` from TanStack Query. Every property you know (`data`, `isLoading`, `isSuccess`, `isError`, `error`, `refetch`) works identically.

### Mutating data — `useGatewayMutation()`

Creating, updating, or deleting data follows the same TanStack Query mental model:

```ts
// What you'd write posting to a REST API
const mutation = useMutation(
  (body) => fetch('/api/cases', { method: 'POST', body: JSON.stringify(body) })
);
```

With `useGatewayMutation()`:

```ts
// ✅ Do this
import { useGatewayMutation } from '../gateway/GatewayProvider';

interface CreateCaseInput {
  subject: string;
  description: string;
  priority: string;
}

interface CreateCaseResult {
  id: string;
  caseNumber: string;
}

function CaseForm() {
  const mutation = useGatewayMutation<CreateCaseInput, CreateCaseResult>('cases');

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    mutation.mutate({
      subject: (form.elements.namedItem('subject') as HTMLInputElement).value,
      description: (form.elements.namedItem('description') as HTMLTextAreaElement).value,
      priority: 'Medium',
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="subject" type="text" required />
      <textarea name="description" />
      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Submitting…' : 'Submit'}
      </button>
      {mutation.isSuccess && <p>Case {mutation.data.caseNumber} created.</p>}
      {mutation.isError && <p>Error: {(mutation.error as GatewayError).message}</p>}
    </form>
  );
}
```

The signature is:

```ts
function useGatewayMutation<TBody, TResponse>(
  resource: string,
  method?: 'post' | 'patch' | 'delete'  // defaults to 'post'
): UseMutationResult<TResponse, unknown, TBody>
```

### The full data flow in production

When your component calls `useGatewayQuery(['contacts', accountId], 'contacts', { accountId })`, here is what happens at runtime:

```
React component
  → useGatewayQuery calls gateway.get('contacts', { accountId })
    → GatewayProvider reads the Gateway from context (LwcCallbackGateway in production)
      → LwcCallbackGateway wraps the call in a GatewayRequest and fires it via LWC dispatch
        → The LWC host component's handleDispatch method receives the request
          → Apex: ContactController.getContacts({ accountId }) runs a SOQL query
            → Returns { records: [...], totalCount: N, nextPageToken: null }
          → LWC resolves the Promise
        → LwcCallbackGateway resolves with GatewayResponse<T>
      → useGatewayQuery unwraps .data and returns it to TanStack Query
    → TanStack Query caches the result
  → React component re-renders with data
```

In tests the same call takes a different branch after the first arrow:

```
React component
  → useGatewayQuery calls gateway.get('contacts', { accountId })
    → GatewayProvider reads the Gateway from context (MockGateway in tests)
      → MockGateway looks up the 'contacts.get' handler you registered
        → Runs your handler function synchronously
      → Returns GatewayResponse<T> from the handler's return value
    → TanStack Query caches and returns the result
  → React component re-renders with data
```

Your component has no idea which path was taken.

### Your component imports nothing from Salesforce

This is a hard rule enforced by the abstraction:

```ts
// ❌ Don't do this — imports LWC-specific module, breaks in Vitest and Vite dev
import { createCase } from '@salesforce/apex/CaseController.createCase';

// ✅ Do this — works in production, tests, and local dev identically
import { useGatewayMutation } from '../gateway/GatewayProvider';
const mutation = useGatewayMutation('cases');
```

---

## 4. The GraphQL Gateway

The `GraphQLGateway` is an alternative to `LwcCallbackGateway` that calls the Salesforce GraphQL API directly instead of routing through an Apex controller. **Your React component code is unchanged** — it still calls `useGatewayQuery()` and `useGatewayMutation()`. The gateway swap happens entirely in the LWC host layer.

### When to use GraphQL vs Apex

| Situation | Use |
|---|---|
| Read-heavy UI — field selection, cursor pagination, related records in one round trip | `GraphQLGateway` |
| Server-side business logic, complex DML, platform events, Named Credential callouts | `LwcCallbackGateway` (Apex) |
| You need `WITH USER_MODE` query control or bulkified DML | Apex |
| Simple CRUD with cursor pagination and no server logic | `GraphQLGateway` |

Both gateways implement the same `Gateway` interface. Use `MockGateway` for tests regardless of which production gateway will be used — the mock has no dependency on either.

### The `GRAPHQL_ERROR` error code

GraphQL errors surface differently from Apex errors. The Salesforce GraphQL API never throws for query-level problems — instead it returns them in `result.errors[]`. The `GraphQLGateway` converts those into a thrown `Error` with `code: 'GRAPHQL_ERROR'` and a `graphqlErrors` array property.

Your component error handling covers both error shapes if you display `error.message`:

```ts
const { data, isError, error } = useGatewayQuery<ContactList>(
  ['contacts'],
  'contacts',
);

if (isError) {
  // Works for FIELD_ERROR (Apex), APEX_ERROR, GRAPHQL_ERROR, and NOT_FOUND alike
  return <Alert variant="error" body={(error as Error).message} />;
}
```

If you need to distinguish field-level errors (e.g. to highlight a specific form field), check `code === 'FIELD_ERROR'` — that code only comes from Apex controllers that use the normalized error envelope. `GRAPHQL_ERROR` means the query itself was rejected by the server.

### The `relayEdges` and `sfValue` helpers

When the LWC host uses `GraphQLGateway`, the `toResponse` function in the route definition unwraps the Salesforce UIAPI GraphQL response shape into the flat records your component expects. Two helpers do the heavy lifting:

- `relayEdges(connection)` — unwraps the Relay `edges → node[]` shape, filtering null nodes
- `sfValue(field)` — unwraps the `{ value: T }` wrapper that Salesforce puts on every scalar field

You do not call these in your React components. The LWC host's route definition calls them inside `toResponse`, and your component receives the already-flattened data. Example of what the route definition looks like (for context, not for you to write):

```ts
// In the LWC host — written by the Salesforce developer, not you.
// Your component receives { id, name, title } objects regardless of which gateway was used.
toResponse: (data) => {
  const conn = data?.uiapi?.query?.Contact;
  return {
    data: {
      records: relayEdges(conn).map(n => ({
        id: n.Id,
        name: sfValue(n.Name),
        title: sfValue(n.Title),
      })),
      nextPageToken: conn?.pageInfo?.endCursor ?? null,
    },
  };
},
```

The key point: your component receives `{ id, name, title }` objects whether the backing implementation is SOQL via Apex or GraphQL via `sdk-data`. The flattening is the LWC host's responsibility, not yours.

### Your component code is unchanged

```ts
// This component works identically whether the LWC host uses LwcCallbackGateway,
// GraphQLGateway, or MockGateway. Zero changes required to switch.
function ContactList() {
  const { data, isLoading, isError, error } = useGatewayQuery<{ records: Contact[] }>(
    ['contacts'],
    'contacts',
    { search: searchTerm },
  );

  if (isLoading) return <p>Loading…</p>;
  if (isError) return <Alert variant="error" body={(error as Error).message} />;

  return (
    <Table
      caption="Contacts"
      headers={headers}
      rows={(data?.records ?? []).map(toRow)}
    />
  );
}
```

---

## 5. Local Development Workflow

The e2e fixture app in `e2e/fixtures/` is a plain Vite + React app — no Salesforce org, no browser extensions, no CLI authentication. It runs with:

```sh
npm run e2e:fixtures:build  # build the fixture bundle
npm run e2e:fixtures:preview  # serve on http://localhost:4173
```

For rapid iteration during development use `npm run dev` (runs `tsup --watch`) alongside your own Vite harness pointing at the local source via the alias in `e2e/fixtures/vite.config.ts`.

Because the fixture app uses the `@sfgps-ds/react-uswds` alias to point at `src/index.ts` directly, any change to the source is reflected immediately on save.

### Registering mock handlers

Instantiate `MockGateway` and call `.on()` before mounting your component. The key is `'<resource>.<method>'`:

```ts
import { MockGateway } from '../gateway/MockGateway';
import { GatewayProvider } from '../gateway/GatewayProvider';

const gateway = new MockGateway()
  .on('contacts.get', (params) => [
    { id: '001', name: 'Alice Martin', email: 'alice@example.gov', phone: '555-0100', title: 'Director' },
    { id: '002', name: 'Bob Chen', email: 'bob@example.gov', phone: '555-0101', title: 'Analyst' },
  ])
  .on('cases.post', (_, body) => ({
    id: '5001X000000TEST',
    caseNumber: '00001234',
  }));

// Then wrap your component:
<GatewayProvider gateway={gateway}>
  <MyFeature accountId="001X000000TEST" />
</GatewayProvider>
```

`.on()` returns `this`, so handlers chain.

### Simulating errors

Throw a `GatewayError`-shaped object from your handler:

```ts
const gateway = new MockGateway()
  .on('contacts.get', () => {
    throw {
      code: 'QUERY_FAILED',
      message: 'SOQL query timed out',
    };
  });
```

Your component's `isError` will be `true` and `error` will be the thrown object. This lets you develop and QA error UI without access to a broken database.

### Simulating loading states

Set `MOCK_LATENCY_MS` in your environment before running the fixture:

```sh
MOCK_LATENCY_MS=2000 npm run e2e:fixtures:preview
```

All `MockGateway` responses will be delayed by 2 seconds. Use this to test skeleton screens, disabled submit buttons, and any other loading-state UI.

### Toggling feature flags locally

Edit `mockConfig.featureFlags` in `src/config/__mocks__/AppConfigProvider.tsx`:

```ts
// src/config/__mocks__/AppConfigProvider.tsx
export const mockConfig: AppConfig = {
  // ...
  featureFlags: {
    newDashboard: true,    // change to false to develop the old path
    betaSearch: true,      // turn on a flag that's still off in production
  },
};
```

Or override it in a specific fixture wrapper without touching the shared mock:

```tsx
function wrapper({ children }: { children: React.ReactNode }) {
  return (
    <AppConfigContext.Provider value={{ ...mockConfig, featureFlags: { newDashboard: false } }}>
      {children}
    </AppConfigContext.Provider>
  );
}
```

---

## 6. Error Handling

### The normalized error contract

Every error that comes back through the gateway has the same shape regardless of whether it originated in Salesforce DML validation, an Apex exception, or a custom MuleSoft integration:

```ts
// src/gateway/types.ts
interface GatewayError {
  code: string;                          // 'FIELD_ERROR' | 'APEX_ERROR' | 'NOT_FOUND' | ...
  message: string;                       // human-readable summary
  fieldErrors?: Record<string, string[]>; // per-field messages, present when code === 'FIELD_ERROR'
}
```

When `CaseController.createCase()` fails on the server because `Subject` was blank, it serializes this JSON and throws it:

```json
{
  "code": "FIELD_ERROR",
  "message": "Validation failed",
  "fieldErrors": {
    "Subject": ["Subject is required"]
  }
}
```

Your React component receives that exact shape as the `error` value from `useGatewayMutation`. You write one error-display pattern and it works for Salesforce DML errors, Apex exceptions, and mock errors alike.

### Form error display pattern

```tsx
import { useGatewayMutation } from '../gateway/GatewayProvider';
import type { GatewayError } from '../gateway/types';

interface CreateCaseInput {
  subject: string;
  description: string;
  priority: string;
}

interface CreateCaseResult {
  id: string;
  caseNumber: string;
}

function CaseForm() {
  const mutation = useGatewayMutation<CreateCaseInput, CreateCaseResult>('cases');

  const gatewayError = mutation.isError ? (mutation.error as GatewayError) : null;
  const fieldErrors = gatewayError?.fieldErrors ?? {};

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    mutation.mutate({
      subject: data.get('subject') as string,
      description: data.get('description') as string,
      priority: 'Medium',
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="subject">Subject</label>
        <input id="subject" name="subject" type="text" />
        {fieldErrors.Subject?.map((msg, i) => (
          <span key={i} role="alert" className="usa-error-message">{msg}</span>
        ))}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" />
      </div>

      {gatewayError && gatewayError.code !== 'FIELD_ERROR' && (
        <div role="alert" className="usa-alert usa-alert--error">
          <p>{gatewayError.message}</p>
        </div>
      )}

      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Submitting…' : 'Submit'}
      </button>

      {mutation.isSuccess && (
        <p>Case {mutation.data.caseNumber} created successfully.</p>
      )}
    </form>
  );
}
```

The `fieldErrors` lookup is identical whether the error came from the real Apex controller, a mock handler that threw `{ code: 'FIELD_ERROR', fieldErrors: { Subject: ['Required'] } }`, or a future MuleSoft integration that normalizes to the same envelope. Component code never branches on where data came from.

---

## 7. Testing Your Components

All tests use `MockGateway`. There is no HTTP mocking layer (`msw`, `nock`, `jest.mock(fetch)`) — the gateway abstraction sits above the transport layer entirely.

### Unit test for a component using `useGatewayQuery`

```tsx
/// <reference types="@testing-library/jest-dom" />
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GatewayProvider } from '../gateway/GatewayProvider';
import { MockGateway } from '../gateway/MockGateway';
import { AppConfigProvider } from '../config/AppConfigProvider';
import { ContactList } from './ContactList';

function makeWrapper(gateway: MockGateway) {
  const qc = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={qc}>
      <AppConfigProvider config={{
        orgId: '00D_TEST',
        userId: '005_TEST',
        userLocale: 'en-US',
        isProduction: false,
        featureFlags: {},
        agentforceAgentId: null,
      }}>
        <GatewayProvider gateway={gateway}>
          {children}
        </GatewayProvider>
      </AppConfigProvider>
    </QueryClientProvider>
  );
}

describe('ContactList', () => {
  it('renders contacts returned by the gateway', async () => {
    const gateway = new MockGateway().on('contacts.get', () => [
      { id: '001', name: 'Alice Martin', email: 'alice@example.gov', phone: '555-0100', title: 'Director' },
    ]);

    render(<ContactList accountId="ACCT001" />, { wrapper: makeWrapper(gateway) });

    await waitFor(() => expect(screen.getByText('Alice Martin')).toBeInTheDocument());
    expect(screen.getByText('alice@example.gov')).toBeInTheDocument();
  });

  it('renders an error message when the gateway fails', async () => {
    const gateway = new MockGateway().on('contacts.get', () => {
      throw { code: 'QUERY_FAILED', message: 'Database unavailable' };
    });

    render(<ContactList accountId="ACCT001" />, { wrapper: makeWrapper(gateway) });

    await waitFor(() =>
      expect(screen.getByText(/Database unavailable/i)).toBeInTheDocument()
    );
  });
});
```

### Test that simulates a Salesforce field validation error

```tsx
import userEvent from '@testing-library/user-event';

describe('CaseForm', () => {
  it('displays field errors from a FIELD_ERROR gateway response', async () => {
    const gateway = new MockGateway().on('cases.post', () => {
      throw {
        code: 'FIELD_ERROR',
        message: 'Validation failed',
        fieldErrors: { Subject: ['Subject is required'] },
      };
    });

    render(<CaseForm />, { wrapper: makeWrapper(gateway) });

    // Submit with an empty subject to trigger validation
    await userEvent.click(screen.getByRole('button', { name: /submit/i }));

    await waitFor(() =>
      expect(screen.getByText('Subject is required')).toBeInTheDocument()
    );
  });
});
```

### Test that verifies feature flag behavior

```tsx
import { AppConfigContext } from '../config/AppConfigProvider';
import { mockConfig } from '../config/__mocks__/AppConfigProvider';

describe('MyComponent', () => {
  it('renders NewDashboard when newDashboard flag is true', () => {
    const qc = new QueryClient();
    render(
      <QueryClientProvider client={qc}>
        <AppConfigContext.Provider value={{ ...mockConfig, featureFlags: { newDashboard: true } }}>
          <GatewayProvider gateway={new MockGateway()}>
            <MyComponent />
          </GatewayProvider>
        </AppConfigContext.Provider>
      </QueryClientProvider>
    );

    expect(screen.getByTestId('new-dashboard')).toBeInTheDocument();
  });

  it('hides NewDashboard when newDashboard flag is false', () => {
    const qc = new QueryClient();
    render(
      <QueryClientProvider client={qc}>
        <AppConfigContext.Provider value={{ ...mockConfig, featureFlags: { newDashboard: false } }}>
          <GatewayProvider gateway={new MockGateway()}>
            <MyComponent />
          </GatewayProvider>
        </AppConfigContext.Provider>
      </QueryClientProvider>
    );

    expect(screen.queryByTestId('new-dashboard')).not.toBeInTheDocument();
  });
});
```

---

## 8. Multi-Step Wizard Forms (Replacing OmniScript)

OmniScript replacements use `createWizardStore` (Zustand) for global payload accumulation and `useWizardStep` (React Hook Form + Zod) for per-step validation. The mental shift: Zustand is the global memory; RHF is the local validator; the gateway call is the only exit point.

### Setting up the store

Create the store **at module scope**, not inside a component. One store per wizard.

```ts
import { createWizardStore } from '@sfgps-ds/react-bridge';

interface CasePayload {
  agency: string;
  subject: string;
  body: string;
  priority: 'Low' | 'Medium' | 'High';
}

// Module scope — survives step remounts and back-navigation
export const useCaseWizard = createWizardStore<CasePayload>({
  agency: '',
  subject: '',
  body: '',
  priority: 'Medium',
});
```

### Writing a step component

Each step validates only its own fields. It reads `defaultValues` from the store so back-navigation restores the user's answers.

```tsx
import { z } from 'zod';
import { useController } from 'react-hook-form';
import { useWizardStep } from '@sfgps-ds/react-bridge';
import { Input, ErrorSummary } from '@sfgps-ds/react-uswds';
import { useCaseWizard } from './useCaseWizard';

const stepSchema = z.object({
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  priority: z.enum(['Low', 'Medium', 'High']),
});

function StepDraft({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { payload, updatePayload } = useCaseWizard();
  const { register, control, errors, handleStepSubmit } = useWizardStep({
    schema: stepSchema,
    storePayload: payload,
    updatePayload,
    onNext,
  });

  // useController bridges RHF to USWDS components that need controlled value/onChange
  const { field: priorityField } = useController({ name: 'priority', control });

  const validationErrors = Object.entries(errors).map(([fieldId, err]) => ({
    fieldId,
    message: (err as { message?: string })?.message ?? '',
  }));

  return (
    <form onSubmit={handleStepSubmit} noValidate>
      {validationErrors.length > 0 && (
        <ErrorSummary heading="Fix the following errors" errors={validationErrors} />
      )}
      {/* register() binds uncontrolled inputs — no re-renders on keystrokes */}
      <Input fieldName="subject" label="Subject" required {...register('subject')} />
      <Select
        fieldName="priority"
        label="Priority"
        options={[...]}
        value={priorityField.value}
        onChange={priorityField.onChange}
      />
      <div>
        <Button variant="outline" label="Back" onClick={onBack} />
        <Button type="submit" label="Next" />
      </div>
    </form>
  );
}
```

### Submitting from the orchestrator

The orchestrator tracks the current step and makes the single gateway call on final submit. It never validates — that's the step's job.

```tsx
function CaseWizard() {
  const [step, setStep] = useState(1);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { payload, reset } = useCaseWizard();
  const { mutate: submit, isPending } = useGatewayMutation<CasePayload, { caseNumber: string }>('cases');

  function handleFinalSubmit() {
    // Clear any prior submission error before retrying.
    setSubmitError(null);
    // One call. Apex receives the complete typed payload.
    // Validation Rules, Flows, and Triggers handle everything else.
    submit(payload, {
      onSuccess: () => { reset(); setStep(1); },
      onError: (err) => {
        // The wizard store is still populated — the user can fix and resubmit
        // without re-entering data. Always handle onError: government forms will
        // fail in production and the user needs a recovery path.
        setSubmitError((err as Error)?.message ?? 'Submission failed. Please try again.');
      },
    });
  }

  return (
    <>
      {submitError && (
        <Alert heading="Submission error" type="error">{submitError}</Alert>
      )}
      {step === 1 && <StepAgency onNext={() => setStep(2)} />}
      {step === 2 && <StepDraft onNext={() => setStep(3)} onBack={() => setStep(1)} />}
      {step === 3 && <StepReview onBack={() => setStep(2)} onSubmit={handleFinalSubmit} isPending={isPending} />}
    </>
  );
}
```

> **Always handle `onError` on the final submit.** The wizard store is still populated when a gateway call fails — the user stays on the review step and can resubmit without re-entering data. Displaying an `<Alert type="error">` above the step gives the user a clear recovery path. Never leave `onError` undefined in a production wizard.

### Testing a wizard step

Provide the store's payload as `storePayload` and assert that `updatePayload` receives the correct value after a valid submit.

```tsx
import { createWizardStore } from '@sfgps-ds/react-bridge';

it('calls updatePayload with validated data on valid submit', async () => {
  const store = createWizardStore({ subject: '', priority: 'Medium' as const });
  const updatePayload = vi.fn();
  const onNext = vi.fn();

  // Pre-populate so the step renders valid default values
  store.getState().updatePayload({ subject: 'FOIA request for 2024 records', priority: 'High' });

  const { result } = renderHook(() =>
    useWizardStep({
      schema: stepSchema,
      storePayload: store.getState().payload,
      updatePayload,
      onNext,
    })
  );

  await act(async () => { await result.current.handleStepSubmit(); });

  expect(updatePayload).toHaveBeenCalledWith(
    expect.objectContaining({ subject: 'FOIA request for 2024 records' })
  );
  expect(onNext).toHaveBeenCalledOnce();
});
```

---

## 9. Real-Time Updates (Platform Events and CDC)

When a backend Flow or async Apex job completes, your React component needs to update without a page refresh. The platform event pattern handles this.

### How it works

React cannot import `lightning/empApi` — it runs outside the LWC DOM. The bridge works in three steps:

1. The LWC host (`lwcEmpBridge`) subscribes to `lightning/empApi` and calls `_setReactProps({ __emp__: envelope })` on each message.
2. `sfGpsDsReactMount` re-renders the React tree with the new `__emp__` prop.
3. `usePlatformEvent` reads the envelope, checks the channel, and calls your `onEvent` handler.

### Hook usage

```tsx
import { usePlatformEvent } from '@sfgps-ds/react-bridge';
import type { EmpEnvelope } from '@sfgps-ds/react-bridge';
import { useQueryClient } from '@tanstack/react-query';

interface CaseUpdatePayload {
  CaseId__c: string;
  Status__c: string;
}

interface CaseStatusCardProps {
  caseId: string;
  __emp__?: EmpEnvelope<CaseUpdatePayload>;  // injected by the LWC host
}

function CaseStatusCard({ caseId, __emp__: empEnvelope }: CaseStatusCardProps) {
  const queryClient = useQueryClient();

  usePlatformEvent<CaseUpdatePayload>({
    envelope: empEnvelope,
    channel: '/event/CaseUpdate__e',
    onEvent: (payload) => {
      if (payload.CaseId__c === caseId) {
        // Invalidate the query — TanStack refetches automatically.
        // No business logic here: the backend already decided the new status.
        queryClient.invalidateQueries({ queryKey: ['case', caseId] });
      }
    },
  });

  const { data } = useGatewayQuery<{ status: string }>(['case', caseId], 'case', { caseId });
  return <StatusBadge status={data?.status ?? 'unknown'} />;
}
```

### LWC host setup

In the design-system subclass of `lwcReactConfigLoader`, subscribe via `lwcEmpBridge` in `connectedCallback`:

```js
import LwcReactConfigLoader from 'c/lwcReactConfigLoader';
import LwcEmpBridge from 'c/lwcEmpBridge';

export default class MyConfigLoader extends LwcReactConfigLoader {
  connectedCallback() {
    super.connectedCallback();
    this._empBridge = new LwcEmpBridge({
      channels: ['/event/CaseUpdate__e', '/data/CaseChangeEvent'],
      replayId: -1,  // -1 = new events only; -2 = replay all retained events
      onEvent: (envelope) => {
        // Forward raw — no inspection, no business logic
        this._setReactProps({ __emp__: envelope });
      },
    });
    this._empBridge.connect();
  }

  disconnectedCallback() {
    this._empBridge?.disconnect();
    super.disconnectedCallback();
  }
}
```

### Channel reference

| Use case | Channel pattern |
|---|---|
| Platform Event | `/event/YourEvent__e` |
| CDC — standard object | `/data/CaseChangeEvent` |
| CDC — custom object | `/data/YourObject__ChangeEvent` |
| Streaming API v1 (legacy) | `/topic/YourPushTopic` |

`replayId: -1` delivers only new events (correct for live UI updates). Use `-2` to replay the last 24 hours (for a component that needs to catch up after a slow page load).

### The business logic rule

**`onEvent` must only update React state or invalidate queries.** All decisions about what the event means — whether to retry, what to do with the new status, whether to show a notification — belong in the backend Flow or Trigger that published the event. React only reacts.

### Testing

Pass a well-formed `EmpEnvelope` object directly as a prop — no mocking required:

```tsx
it('invalidates the case query when a matching CaseUpdate event arrives', async () => {
  const invalidate = vi.fn();
  vi.mocked(useQueryClient).mockReturnValue({ invalidateQueries: invalidate } as any);

  const envelope: EmpEnvelope<CaseUpdatePayload> = {
    channel: '/event/CaseUpdate__e',
    data: { event: { replayId: 1 }, payload: { CaseId__c: '500X', Status__c: 'Closed' } },
  };

  render(<CaseStatusCard caseId="500X" __emp__={envelope} />, { wrapper });
  await waitFor(() => expect(invalidate).toHaveBeenCalledWith({ queryKey: ['case', '500X'] }));
});
```

---

## 10. The Three Things Salesforce Ops Manages (That You Never Touch)

This section exists so you know where to stop when a feature involves configuration, external APIs, or data model changes.

### Custom Metadata records

Feature flags and config values live in `AppConfig__mdt` Custom Metadata records in the Salesforce org. Adding a new feature flag means an ops team member (or a developer with org access) creates a new record in **Setup → Custom Metadata Types → AppConfig → Manage Records** with `IsFeatureFlag__c = true`. No code change, no deploy, no PR. You add `useFeatureFlag('myNewFlag')` to your component and read the docs for that section to know what value it returns in dev (controlled by `mockConfig`) vs. production (controlled by the record).

### Named Credentials

When Apex calls an external system (a REST API outside Salesforce), it uses a Named Credential — a named pointer to an endpoint URL plus authentication details configured in **Setup → Named Credentials**. The name (`ExternalCaseAPI`, for example) is referenced in Apex code, but the URL, client ID, and secret are never in source control. This is Salesforce's equivalent of secrets management. You do not configure Named Credentials. If a data source needs to change (e.g., swapping a direct Salesforce query for a MuleSoft endpoint), ops adds a Named Credential and a developer updates the Apex routing in `GatewayMixin` — zero React or LWC changes are required.

### Apex controllers

`AppConfigController`, `CaseController`, and `ContactController` are already written, tested, and deployed. They are the server layer. You consume their outputs through the gateway abstraction. You do not need to modify them to build a new React feature that uses existing data operations. If you need a new data operation that doesn't exist yet, that's an Apex change — open an issue or coordinate with the team member who owns the Salesforce backend.

The division of responsibility is:

```
React component code    — your responsibility
GatewayProvider         — your responsibility
MockGateway handlers    — your responsibility
────────────────────────────────────────────
LwcCallbackGateway      — bridge layer, rarely touched
GraphQLGateway          — bridge layer, rarely touched (alternative to LwcCallbackGateway)
LWC host component      — bridge layer, rarely touched
────────────────────────────────────────────
Apex controllers        — Salesforce backend team
GraphQL query strings   — Salesforce backend team (inside LWC host route definitions)
Custom Metadata records — ops / Salesforce admin
Named Credentials       — ops / Salesforce admin
```

Everything above the line is React code that runs in Vite and Vitest. Everything below it requires a Salesforce org to change.

---

## 11. Admin-Configurable Wiring — Two Personas, One Architecture

This section explains how the same component can serve both a React developer building a feature and a Salesforce administrator configuring it for a specific deployment — without either persona touching the other's layer.

### The two personas

**React developer:** Names resources (`'contacts'`), writes Container components that call `useGatewayQuery('contacts', ...)`, and defines what data shape to expect. Never imports `@salesforce/apex/*` or `@salesforce/sdk-data` directly.

**Salesforce administrator:** Configures which backend a resource name routes to, toggles feature flags, and manages org-level settings — all from Salesforce Setup. Never touches React code.

### Why Experience Builder is NOT the answer here

UIBundle apps surface in **App Launcher** — they are standalone React SPAs, not Experience Cloud pages assembled in Experience Builder. Experience Builder's property panel is only available for ExperienceBundle (LWR) sites. For UIBundle apps, the admin configuration mechanism is **Custom Metadata Types**.

### Phase 1 — Feature flags and config via `AppConfig__mdt`

Admins manage app-level settings in **Setup → Custom Metadata Types → AppConfig → Manage Records**:

| Record | What it controls |
|---|---|
| `locale` | Default locale passed to `DatePicker`, `MemorableDate`, etc. |
| `agentforceAgentId` | Enables the Agentforce widget when set |
| `newDashboard` (feature flag) | `useFeatureFlag('newDashboard')` returns `true` / `false` |

No code deploy. No PR. The next page load reads the updated value.

### Phase 2 — Backend routing via `GatewayRoute__mdt` (planned — see P2-7)

Admins will also be able to control *which backend* a resource name routes to. A `GatewayRoute__mdt` record for `contacts` might say:

- Use `ContactController.getContacts` (Apex) — for orgs where server-side SOQL is required
- Use `ContactList_v2` (GraphQL) — for orgs where direct UIAPI access is preferred

The React component calling `useGatewayQuery('contacts', ...)` is unchanged in either case. The gateway layer reads the route map from `AppConfigController` at startup and instantiates the correct implementation.

### What this means for your component

Write your Container component against the resource name, not the backend:

```tsx
// ✅ Correct — works regardless of whether AppConfigController routes 'contacts'
// to an Apex controller or a GraphQL query.
function ContactListContainer({ accountId }: { accountId: string }) {
  const { data, isLoading, isError } = useGatewayQuery<Contact[]>(
    ['contacts', accountId],
    'contacts',
    { accountId },
  );
  return <ContactList contacts={data ?? []} loading={isLoading} error={isError} />;
}

// ✅ The presenter is purely visual — no gateway, no Salesforce imports.
function ContactList({ contacts, loading, error }: ContactListProps) {
  if (loading) return <p>Loading...</p>;
  if (error) return <Alert variant="error" heading="Could not load contacts" />;
  return (
    <Table
      headers={[{ title: 'Name', field: 'name' }, { title: 'Email', field: 'email' }]}
      rows={contacts.map(c => [{ value: c.name }, { value: c.email }])}
    />
  );
}
```

An admin can swap the backend for `'contacts'` at any time by editing a CMT record. Your component renders the same output.
