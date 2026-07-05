/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Regression tests for two GraphQLGateway bugs identified in the architecture
 * review.  All tests in this file FAIL before the fix and PASS after.
 *
 * Bug A — SDK instantiated per call (performance)
 *   createDataSDK() is called on every execute().  A page with N TanStack
 *   Query-managed components fires N SDK constructions on first load.
 *   Fix: hoist to a module-level lazy singleton inside the factory.
 *
 * Bug B — silent data loss when sdk.graphql is undefined (correctness)
 *   The optional chain `sdk.graphql?.()` short-circuits to undefined when the
 *   property is absent.  The gateway returns { data: undefined } and TanStack
 *   Query reports isSuccess: true with empty data — no error surfaces.
 *   Fix: assert sdk.graphql is a function and throw SDK_UNAVAILABLE.
 */
import { createGraphQLGateway } from '../GraphQLGateway';

// ---------------------------------------------------------------------------
// Mock @salesforce/sdk-data
// ---------------------------------------------------------------------------

const mockGraphql = vi.fn();
const mockCreateDataSDK = vi.fn();

vi.mock('@salesforce/sdk-data', () => ({
  createDataSDK: mockCreateDataSDK,
  gql: (strings: TemplateStringsArray) => strings.raw[0],
}));

const QUERY = 'query Test { uiapi { query { Contact(first: 1) { edges { node { Id } } } } } }';

function makeGateway() {
  return createGraphQLGateway({
    contacts: { get: { query: QUERY } },
    cases: { post: { query: QUERY } },
  });
}

// ---------------------------------------------------------------------------
// Bug A: createDataSDK() called per execute() — should be called once
// ---------------------------------------------------------------------------

describe('[BUG-A] GraphQLGateway — SDK is a lazy singleton (not recreated per call)', () => {
  beforeEach(() => {
    mockCreateDataSDK.mockReset();
    mockGraphql.mockReset();
    mockGraphql.mockResolvedValue({ data: { id: '1' } });
  });

  it('createDataSDK() is called only once across multiple get() calls', async () => {
    mockCreateDataSDK.mockResolvedValue({ graphql: mockGraphql });
    const gw = makeGateway();

    await gw.get('contacts');
    await gw.get('contacts');
    await gw.get('contacts');

    expect(mockCreateDataSDK).toHaveBeenCalledTimes(1);
  });

  it('createDataSDK() is called only once across mixed get() and post() calls', async () => {
    mockCreateDataSDK.mockResolvedValue({ graphql: mockGraphql });
    const gw = makeGateway();

    await gw.get('contacts');
    await gw.post('cases', { subject: 'Test' });

    expect(mockCreateDataSDK).toHaveBeenCalledTimes(1);
  });

  it('two separate gateway instances each get their own SDK instance', async () => {
    mockCreateDataSDK.mockResolvedValue({ graphql: mockGraphql });
    const gw1 = makeGateway();
    const gw2 = makeGateway();

    await gw1.get('contacts');
    await gw2.get('contacts');

    // Each factory-created gateway has its own lazy SDK — 2 factories = 2 inits
    expect(mockCreateDataSDK).toHaveBeenCalledTimes(2);
  });
});

// ---------------------------------------------------------------------------
// Bug B: sdk.graphql undefined → silent undefined data (should throw)
// ---------------------------------------------------------------------------

describe('[BUG-B] GraphQLGateway — throws SDK_UNAVAILABLE when sdk.graphql is absent', () => {
  beforeEach(() => {
    mockCreateDataSDK.mockReset();
    mockGraphql.mockReset();
  });

  it('throws with code SDK_UNAVAILABLE when sdk.graphql is undefined', async () => {
    mockCreateDataSDK.mockResolvedValue({ graphql: undefined });
    const gw = makeGateway();

    await expect(gw.get('contacts')).rejects.toMatchObject({
      code: 'SDK_UNAVAILABLE',
    });
  });

  it('throws with code SDK_UNAVAILABLE when sdk.graphql is null', async () => {
    mockCreateDataSDK.mockResolvedValue({ graphql: null });
    const gw = makeGateway();

    await expect(gw.get('contacts')).rejects.toMatchObject({
      code: 'SDK_UNAVAILABLE',
    });
  });

  it('throws with code SDK_UNAVAILABLE when sdk has no graphql property at all', async () => {
    mockCreateDataSDK.mockResolvedValue({});
    const gw = makeGateway();

    await expect(gw.get('contacts')).rejects.toMatchObject({
      code: 'SDK_UNAVAILABLE',
    });
  });

  it('does NOT return { data: undefined } when sdk.graphql is missing', async () => {
    mockCreateDataSDK.mockResolvedValue({ graphql: undefined });
    const gw = makeGateway();

    let resolved = false;
    try {
      await gw.get('contacts');
      resolved = true;
    } catch {
      // expected
    }
    expect(resolved).toBe(false);
  });

  it('resolves normally when sdk.graphql IS a function', async () => {
    mockGraphql.mockResolvedValue({ data: { raw: true } });
    mockCreateDataSDK.mockResolvedValue({ graphql: mockGraphql });
    const gw = makeGateway();

    const result = await gw.get('contacts');
    expect(result).toEqual({ data: { raw: true } });
  });
});
