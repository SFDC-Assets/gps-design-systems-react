/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Gateway abstraction types.
 * The Gateway interface is implemented by:
 *   - MockGateway       (test / Storybook)
 *   - LwcCallbackGateway (production — delegates to an Apex @wire method)
 */

export interface GatewayRequest {
  resource: string;
  params?:  Record<string, unknown>;
  body?:    unknown;
  method?:  'get' | 'post' | 'patch' | 'delete';
}

export interface GatewayResponse<T = unknown> {
  data: T;
  meta?: { totalCount?: number; nextPageToken?: string };
}

export interface GatewayError {
  code:         string;
  message:      string;
  fieldErrors?: Record<string, string[]>;
}

export interface Gateway {
  get<T>(resource: string, params?: Record<string, unknown>): Promise<GatewayResponse<T>>;
  post<T>(resource: string, body: unknown): Promise<GatewayResponse<T>>;
  patch<T>(resource: string, id: string, body: unknown): Promise<GatewayResponse<T>>;
  delete(resource: string, id: string): Promise<void>;
}
