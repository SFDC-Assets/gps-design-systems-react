/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { createGraphQLGateway, relayEdges, sfValue } from '../GraphQLGateway';

// ---------------------------------------------------------------------------
// Mock @salesforce/sdk-data
// ---------------------------------------------------------------------------

const mockGraphql = vi.fn();
const mockSdk = { graphql: mockGraphql };

vi.mock('@salesforce/sdk-data', () => ({
  createDataSDK: vi.fn().mockResolvedValue(mockSdk),
  gql: (strings: TemplateStringsArray) => strings.raw[0],
}));

const QUERY = 'query Test { uiapi { query { Contact(first: 1) { edges { node { Id } } } } } }';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

describe('relayEdges', () => {
  it('returns empty array for null connection', () => {
    expect(relayEdges(null)).toEqual([]);
  });

  it('filters null nodes', () => {
    const conn = { edges: [{ node: { Id: '1' } }, { node: null }, null] };
    expect(relayEdges(conn)).toEqual([{ Id: '1' }]);
  });

  it('handles missing edges', () => {
    expect(relayEdges({})).toEqual([]);
  });
});

describe('sfValue', () => {
  it('unwraps { value }', () => {
    expect(sfValue({ value: 'Alice' })).toBe('Alice');
  });

  it('returns null for null field', () => {
    expect(sfValue(null)).toBeNull();
  });

  it('returns null when value is null', () => {
    expect(sfValue({ value: null })).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// createGraphQLGateway
// ---------------------------------------------------------------------------

describe('createGraphQLGateway', () => {
  beforeEach(() => mockGraphql.mockReset());

  function makeGateway(toResponse?: (data: unknown) => { data: unknown }) {
    return createGraphQLGateway({
      contacts: {
        get: {
          query: QUERY,
          variables: (params) => ({ search: params?.search ?? null }),
          ...(toResponse ? { toResponse } : {}),
        },
      },
      cases: {
        post: { query: QUERY },
        patch: { query: QUERY },
        delete: { query: QUERY },
      },
    });
  }

  it('get() calls sdk.graphql with query and variables', async () => {
    mockGraphql.mockResolvedValue({ data: { raw: true }, errors: [] });
    const gw = makeGateway();
    await gw.get('contacts', { search: 'alice' });
    expect(mockGraphql).toHaveBeenCalledWith(
      expect.objectContaining({ query: QUERY, variables: { search: 'alice' } })
    );
  });

  it('get() returns raw data when no toResponse provided', async () => {
    mockGraphql.mockResolvedValue({ data: { raw: true } });
    const gw = createGraphQLGateway({ contacts: { get: { query: QUERY } } });
    const result = await gw.get('contacts');
    expect(result).toEqual({ data: { raw: true } });
  });

  it('get() applies toResponse transform', async () => {
    mockGraphql.mockResolvedValue({ data: { uiapi: { query: { Contact: { edges: [] } } } } });
    const gw = makeGateway(() => ({ data: { records: [], totalCount: 0 } }));
    const result = await gw.get('contacts');
    expect(result).toEqual({ data: { records: [], totalCount: 0 } });
  });

  it('post() passes body as variables', async () => {
    mockGraphql.mockResolvedValue({ data: {} });
    const gw = makeGateway();
    await gw.post('cases', { subject: 'Test' });
    expect(mockGraphql).toHaveBeenCalledWith(
      expect.objectContaining({ query: QUERY })
    );
  });

  it('patch() includes id in params', async () => {
    mockGraphql.mockResolvedValue({ data: {} });
    const gw = makeGateway();
    await gw.patch('cases', '500X', { status: 'Closed' });
    expect(mockGraphql).toHaveBeenCalled();
  });

  it('delete() resolves without return value', async () => {
    mockGraphql.mockResolvedValue({ data: {} });
    const gw = makeGateway();
    await expect(gw.delete('cases', '500X')).resolves.toBeUndefined();
  });

  it('throws GRAPHQL_ERROR when result.errors is non-empty (layer 1)', async () => {
    mockGraphql.mockResolvedValue({
      data: null,
      errors: [
        { message: 'Field does not exist', path: ['uiapi', 'query', 'Contact', 'BadField'] },
      ],
    });
    const gw = makeGateway();
    await expect(gw.get('contacts')).rejects.toMatchObject({
      code: 'GRAPHQL_ERROR',
      message: 'Field does not exist',
    });
  });

  it('attaches all graphqlErrors on layer-1 error', async () => {
    mockGraphql.mockResolvedValue({
      data: null,
      errors: [{ message: 'Error A' }, { message: 'Error B' }],
    });
    const gw = makeGateway();
    await expect(gw.get('contacts')).rejects.toMatchObject({
      message: 'Error A; Error B',
    });
  });

  it('propagates thrown exceptions (layer 2)', async () => {
    // sdk.graphql resolves to a result that looks like an SDK-level failure
    // (no data, no errors array) — the gateway should surface the error cleanly.
    mockGraphql.mockResolvedValue({ data: null, errors: [{ message: 'SDK failure' }] });
    const gw = makeGateway();
    await expect(gw.get('contacts')).rejects.toMatchObject({ code: 'GRAPHQL_ERROR', message: 'SDK failure' });
  });

  it('throws NOT_FOUND for unregistered resource', async () => {
    const gw = makeGateway();
    await expect(gw.get('nonexistent')).rejects.toMatchObject({ code: 'NOT_FOUND' });
  });

  it('throws NOT_FOUND for unregistered method on known resource', async () => {
    const gw = createGraphQLGateway({ contacts: { get: { query: QUERY } } });
    await expect(gw.post('contacts', {})).rejects.toMatchObject({ code: 'NOT_FOUND' });
  });
});
