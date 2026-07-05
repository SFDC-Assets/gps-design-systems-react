/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * LwcCallbackGateway — Gateway implementation for the LWC / LWR host.
 *
 * In production the React bundle is mounted inside an LWC host component.
 * That component exposes an Apex-backed dispatch function that accepts a
 * GatewayRequest and returns a Promise<GatewayResponse>.  This factory
 * wraps that dispatch function in the typed Gateway interface so React
 * component code never needs to know whether it's running under LWC or in
 * a test harness.
 *
 * Usage (inside an LWC host component):
 *   const gateway = createLwcCallbackGateway(this.handleDispatch.bind(this));
 *   ReactDOM.render(<App gateway={gateway} />, this.template.querySelector('.app'));
 */
import type { Gateway, GatewayRequest, GatewayResponse } from './types';

type DispatchFn = (request: GatewayRequest) => Promise<GatewayResponse<unknown>>;

export function createLwcCallbackGateway(dispatch: DispatchFn): Gateway {
  return {
    async get<T>(
      resource: string,
      params: Record<string, unknown> = {}
    ): Promise<GatewayResponse<T>> {
      const request: GatewayRequest = { resource, params, method: 'get' };
      return dispatch(request) as Promise<GatewayResponse<T>>;
    },

    async post<T>(resource: string, body: unknown): Promise<GatewayResponse<T>> {
      const request: GatewayRequest = { resource, body, method: 'post' };
      return dispatch(request) as Promise<GatewayResponse<T>>;
    },

    async patch<T>(
      resource: string,
      id: string,
      body: unknown
    ): Promise<GatewayResponse<T>> {
      const request: GatewayRequest = { resource, params: { id }, body, method: 'patch' };
      return dispatch(request) as Promise<GatewayResponse<T>>;
    },

    async delete(resource: string, id: string): Promise<void> {
      const request: GatewayRequest = { resource, params: { id }, method: 'delete' };
      await dispatch(request);
    },
  };
}
