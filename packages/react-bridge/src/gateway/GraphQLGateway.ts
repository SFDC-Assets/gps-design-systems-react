/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * GraphQLGateway — Gateway implementation backed by the Salesforce GraphQL
 * API via @salesforce/sdk-data.
 *
 * Implements the same Gateway interface as LwcCallbackGateway and MockGateway,
 * so React components that use useGateway() / useGatewayQuery() /
 * useGatewayMutation() require zero changes to switch from Apex to GraphQL.
 *
 * Usage:
 *   import { createGraphQLGateway, relayEdges, sfValue } from './GraphQLGateway';
 *   import { gql } from '@salesforce/sdk-data';
 *
 *   const gateway = createGraphQLGateway({
 *     contacts: {
 *       get: {
 *         query: gql`query GetContacts($search: String) {
 *           uiapi { query { Contact(where: { Name: { like: $search } }, first: 20) {
 *             pageInfo { hasNextPage endCursor }
 *             edges { node { Id Name @optional { value } Title @optional { value } } }
 *           }}}
 *         }`,
 *         variables: (params) => ({ search: params?.search ? `%${params.search}%` : null }),
 *         toResponse: (data) => {
 *           const conn = data?.uiapi?.query?.Contact;
 *           return {
 *             data: {
 *               records: relayEdges(conn).map(n => ({
 *                 id: n.Id,
 *                 name: sfValue(n.Name),
 *                 title: sfValue(n.Title),
 *               })),
 *               totalCount: relayEdges(conn).length,
 *               nextPageToken: conn?.pageInfo?.endCursor ?? null,
 *             },
 *           };
 *         },
 *       },
 *     },
 *   });
 *
 * Error handling (per multiframework-recipes best practices):
 *   Layer 1: result.errors[] — query-level errors (bad fields, auth, missing
 *            required fields). GraphQL never throws for these; they live in
 *            the result object. Converted to GatewayError with code 'GRAPHQL_ERROR'.
 *   Layer 2: thrown exceptions — network failures, SDK errors. Propagated as-is.
 *
 * Relay / Salesforce helpers:
 *   relayEdges(connection) — safely unwraps edges → node[], filtering nulls
 *   sfValue(field)         — unwraps the { value } wrapper on every UIAPI scalar
 */

import type { Gateway, GatewayResponse } from './types';
import { stripProxy } from '../utils/stripProxy';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/** Unwrap a Relay connection's edges to a flat array of non-null nodes. */
export function relayEdges<T>(
  connection: { edges?: Array<{ node?: T | null } | null> | null } | null | undefined
): NonNullable<T>[] {
  return (connection?.edges ?? [])
    .map((e) => e?.node)
    .filter((n): n is NonNullable<T> => n != null);
}

/** Unwrap a Salesforce UIAPI scalar field wrapper `{ value: T }`. */
export function sfValue<T>(
  field: { value?: T | null } | null | undefined
): T | null {
  return field?.value ?? null;
}

// ---------------------------------------------------------------------------
// Route definition
// ---------------------------------------------------------------------------

type Variables = Record<string, unknown>;

interface GraphQLRouteDefinition<TData = unknown, TResponse = unknown> {
  /** The gql-tagged query or mutation string. */
  query: string;
  /**
   * Map gateway params/body to GraphQL variables.
   * Omit if the query takes no variables.
   */
  variables?: (
    params: Record<string, unknown>,
    body: unknown
  ) => Variables;
  /**
   * Transform the raw GraphQL data payload into a GatewayResponse.
   * Must return `{ data: ... }` and optionally `{ meta: ... }`.
   * If omitted, `{ data: rawData }` is returned as-is.
   */
  toResponse?: (data: TData) => GatewayResponse<TResponse>;
}

interface GraphQLRouteMap {
  [resource: string]: {
    get?:    GraphQLRouteDefinition;
    post?:   GraphQLRouteDefinition;
    patch?:  GraphQLRouteDefinition;
    delete?: GraphQLRouteDefinition;
  };
}

// ---------------------------------------------------------------------------
// Error normalisation
// ---------------------------------------------------------------------------

interface GraphQLError {
  message: string;
  path?: string[];
}

function normalizeGraphQLErrors(errors: GraphQLError[]): Error {
  const message = errors.map((e) => e.message).join('; ');
  const err = new Error(message) as Error & { code: string; graphqlErrors: GraphQLError[] };
  err.code = 'GRAPHQL_ERROR';
  err.graphqlErrors = errors;
  return err;
}

// ---------------------------------------------------------------------------
// Factory
// ---------------------------------------------------------------------------

/**
 * Create a Gateway backed by the Salesforce GraphQL API.
 *
 * @param routes Map of resource names to per-method route definitions.
 * @returns A Gateway instance ready to be passed to GatewayProvider.
 */
export function createGraphQLGateway(routes: GraphQLRouteMap): Gateway {
  // Lazy singleton — createDataSDK() is called once per gateway instance, not
  // once per execute() call. Re-creating the SDK on every request wasted auth
  // context initialization and the internal TanStack Query-like cache the SDK
  // maintains for GET routes. (BUG-A fix)
  let sdkPromise: Promise<Awaited<ReturnType<typeof import('@salesforce/sdk-data')['createDataSDK']>>> | null = null;

  function getSDK() {
    if (!sdkPromise) {
      sdkPromise = import('@salesforce/sdk-data').then((m) => m.createDataSDK());
    }
    return sdkPromise;
  }

  async function execute<T>(
    resource: string,
    method: 'get' | 'post' | 'patch' | 'delete',
    params: Record<string, unknown>,
    body: unknown
  ): Promise<GatewayResponse<T>> {
    const route = routes[resource]?.[method] as GraphQLRouteDefinition<unknown, T> | undefined;
    if (!route) {
      throw Object.assign(
        new Error(`No GraphQL route for ${resource}.${method}`),
        { code: 'NOT_FOUND' }
      );
    }

    // sdk-data is only available in the Salesforce runtime bundle.
    // Callers running in Vite local dev should use MockGateway instead.
    const sdk = await getSDK();

    // Assert sdk.graphql is callable before invoking it. The optional-chain
    // sdk.graphql?.() silently returned undefined when the property was absent
    // (beta SDK, misconfigured env, or GA rename not yet applied), causing the
    // gateway to resolve { data: undefined } with TanStack reporting isSuccess
    // — no error surfaced. (BUG-B fix)
    if (typeof sdk.graphql !== 'function') {
      throw Object.assign(
        new Error(
          '[GraphQLGateway] sdk.graphql is not available. ' +
          'Ensure @salesforce/sdk-data is loaded in the Salesforce runtime. ' +
          'For local dev, use MockGateway instead of GraphQLGateway.'
        ),
        { code: 'SDK_UNAVAILABLE' }
      );
    }

    const variables = route.variables ? route.variables(params, body) : undefined;
    const result = await sdk.graphql({ query: route.query, variables });

    // Layer 1: query-level errors in result.errors[] — never thrown by the SDK
    if (result?.errors?.length) {
      throw normalizeGraphQLErrors(result.errors as GraphQLError[]);
    }

    const rawData = result?.data as unknown;

    if (route.toResponse) {
      return stripProxy(route.toResponse(rawData)) as GatewayResponse<T>;
    }
    return stripProxy({ data: rawData as T }) as GatewayResponse<T>;
  }

  return {
    get<T>(resource: string, params: Record<string, unknown> = {}): Promise<GatewayResponse<T>> {
      return execute<T>(resource, 'get', params, undefined);
    },
    post<T>(resource: string, body: unknown): Promise<GatewayResponse<T>> {
      return execute<T>(resource, 'post', {}, body);
    },
    patch<T>(resource: string, id: string, body: unknown): Promise<GatewayResponse<T>> {
      return execute<T>(resource, 'patch', { id }, body);
    },
    async delete(resource: string, id: string): Promise<void> {
      await execute(resource, 'delete', { id }, undefined);
    },
  };
}
