/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * GatewayProvider — injects a Gateway instance into the React component tree
 * and exposes TanStack Query wrappers that components use to fetch and mutate
 * data through the gateway abstraction.
 *
 * Components never import the concrete gateway implementation directly; they
 * call useGateway() / useGatewayQuery() / useGatewayMutation() and receive
 * whatever gateway was provided at the application root.  This makes it
 * trivial to swap in a MockGateway during tests or Storybook usage.
 */
import { createContext, useContext, useRef, type ReactNode } from 'react';
import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryResult,
  type UseMutationResult,
  type QueryKey,
} from '@tanstack/react-query';
import type { Gateway } from './types';

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const GatewayContext = createContext<Gateway | null>(null);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function GatewayProvider({
  gateway,
  children,
}: {
  gateway: Gateway;
  children: ReactNode;
}) {
  return (
    <GatewayContext.Provider value={gateway}>{children}</GatewayContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Base hook
// ---------------------------------------------------------------------------

export function useGateway(): Gateway {
  const ctx = useContext(GatewayContext);
  if (ctx === null) {
    throw new Error('useGateway must be used inside GatewayProvider');
  }
  return ctx;
}

// ---------------------------------------------------------------------------
// Query hook — wraps gateway.get() with TanStack Query
// ---------------------------------------------------------------------------

export function useGatewayQuery<T>(
  key: QueryKey,
  resource: string,
  params?: Record<string, unknown>
): UseQueryResult<T> {
  const gateway = useGateway();
  return useQuery<T>({
    queryKey: key,
    queryFn: async () => {
      const response = await gateway.get<T>(resource, params);
      return response.data;
    },
  });
}

// ---------------------------------------------------------------------------
// Mutation hook — wraps gateway.post() (or another method) with TanStack Query
// ---------------------------------------------------------------------------

export interface UseGatewayMutationOptions {
  /** Query keys to invalidate on successful mutation. Each string is matched
   *  as the first element of a TanStack QueryKey so all related queries are
   *  invalidated (e.g. 'cases' invalidates ['cases'], ['cases', 'list'], etc.). */
  invalidateKeys?: string[];
}

export function useGatewayMutation<TBody = unknown, TResponse = unknown>(
  resource: string,
  method: 'post' | 'patch' | 'delete' = 'post',
  idField: string = 'id',
  options: UseGatewayMutationOptions = {}
): UseMutationResult<TResponse, unknown, TBody> {
  const gateway = useGateway();
  const queryClient = useQueryClient();
  // In-flight guard — prevents concurrent mutations on the same resource from
  // reaching the gateway (and ultimately Apex DML) more than once at a time.
  // Without this, a user double-clicking Submit fires two concurrent post()
  // calls, both of which succeed, creating duplicate records (GW-3 fix).
  // The guard is per hook instance (per component mount), which is the correct
  // scope: two different form components may legitimately submit concurrently.
  const inFlightRef = useRef(false);

  // Dev-mode serialization guard: catch non-JSON-serializable values before
  // they reach the LWS proxy boundary. JSON.stringify throws on BigInt and
  // circular references; in both cases the error surfaces as a cryptic LWS
  // crash rather than a clear validation message. Runs only in development
  // to avoid the stringify overhead in production.
  function assertSerializable(value: unknown): void {
    if (process.env.NODE_ENV !== 'production') {
      try {
        JSON.stringify(value);
      } catch (err) {
        throw Object.assign(
          new Error(
            `[useGatewayMutation] '${resource}' mutation body contains a non-serializable value ` +
            `(circular reference or BigInt). Only plain JSON-compatible objects may be passed. ` +
            `Original error: ${String(err)}`
          ),
          { code: 'SERIALIZATION_ERROR' }
        );
      }
    }
  }

  const { invalidateKeys } = options;

  return useMutation<TResponse, unknown, TBody>({
    onSuccess: () => {
      if (invalidateKeys?.length) {
        invalidateKeys.forEach(key =>
          queryClient.invalidateQueries({ queryKey: [key] })
        );
      }
    },
    mutationFn: async (body: TBody) => {
      if (inFlightRef.current) {
        throw Object.assign(
          new Error(`A ${resource} mutation is already in flight. Wait for it to complete before submitting again.`),
          { code: 'IN_FLIGHT' }
        );
      }
      assertSerializable(body);
      inFlightRef.current = true;
      try {
        if (method === 'post') {
          const response = await gateway.post<TResponse>(resource, body);
          return response.data;
        }
        if (method === 'patch') {
          const bodyRecord = body as Record<string, unknown>;
          const id = bodyRecord[idField];
          const { [idField]: _id, ...rest } = bodyRecord;
          const response = await gateway.patch<TResponse>(resource, String(id ?? ''), rest);
          return response.data;
        }
        // delete
        const { [idField]: id } = body as Record<string, unknown>;
        await gateway.delete(resource, String(id ?? ''));
        return undefined as TResponse;
      } finally {
        inFlightRef.current = false;
      }
    },
  });
}
