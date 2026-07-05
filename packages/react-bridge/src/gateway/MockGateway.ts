/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * MockGateway — in-memory Gateway implementation for tests and Storybook.
 *
 * Register handlers with .on('<resource>.<method>', handler) where method is
 * one of get | post | patch | delete.  A handler receives (params, body) and
 * must return the data payload (not wrapped in GatewayResponse).
 *
 * Wildcard handlers keyed as '*.get' (etc.) match any resource for that
 * method and are used as fallbacks when no specific handler is registered.
 *
 * Optional MOCK_LATENCY_MS env var adds artificial delay so UI loading states
 * can be exercised during development.
 */
import type { Gateway, GatewayResponse } from './types';

type HandlerFn = (params: Record<string, unknown>, body: unknown) => unknown;

export class MockGateway implements Gateway {
  private handlers: Map<string, HandlerFn> = new Map();

  /**
   * Register a handler for "<resource>.<method>".
   * Returns `this` so calls can be chained.
   */
  on(key: string, handler: HandlerFn): this {
    this.handlers.set(key, handler);
    return this;
  }

  // ---------------------------------------------------------------------------
  // Private helpers
  // ---------------------------------------------------------------------------

  private resolve(
    resource: string,
    method: 'get' | 'post' | 'patch' | 'delete'
  ): HandlerFn {
    const specific = this.handlers.get(`${resource}.${method}`);
    if (specific) return specific;

    const wildcard = this.handlers.get(`*.${method}`);
    if (wildcard) return wildcard;

    throw { code: 'NOT_FOUND', message: `No mock handler registered for ${resource}.${method}` };
  }

  private async withLatency<T>(fn: () => T): Promise<GatewayResponse<T>> {
    const latency = parseInt(process.env.MOCK_LATENCY_MS ?? '0', 10);
    if (latency > 0) {
      await new Promise<void>((resolve) => setTimeout(resolve, latency));
    }
    const data = fn() as T;
    return { data };
  }

  // ---------------------------------------------------------------------------
  // Gateway interface
  // ---------------------------------------------------------------------------

  async get<T>(
    resource: string,
    params: Record<string, unknown> = {}
  ): Promise<GatewayResponse<T>> {
    const handler = this.resolve(resource, 'get');
    return this.withLatency<T>(() => handler(params, undefined) as T);
  }

  async post<T>(resource: string, body: unknown): Promise<GatewayResponse<T>> {
    const handler = this.resolve(resource, 'post');
    return this.withLatency<T>(() => handler({}, body) as T);
  }

  async patch<T>(
    resource: string,
    id: string,
    body: unknown
  ): Promise<GatewayResponse<T>> {
    const handler = this.resolve(resource, 'patch');
    return this.withLatency<T>(() => handler({ id }, body) as T);
  }

  async delete(resource: string, id: string): Promise<void> {
    const handler = this.resolve(resource, 'delete');
    const latency = parseInt(process.env.MOCK_LATENCY_MS ?? '0', 10);
    if (latency > 0) {
      await new Promise<void>((resolve) => setTimeout(resolve, latency));
    }
    handler({ id }, undefined);
  }
}
