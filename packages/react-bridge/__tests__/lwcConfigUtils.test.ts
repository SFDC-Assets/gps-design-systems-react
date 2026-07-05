/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { normalizeApexError, createFrontdoorScheduler } from '../main/default/lwc/lwcConfigUtils/lwcConfigUtils.js';

// ---------------------------------------------------------------------------
// normalizeApexError
// ---------------------------------------------------------------------------

describe('normalizeApexError', () => {
  it('returns Error("Unknown error") for falsy input', () => {
    expect(normalizeApexError(null).message).toBe('Unknown error');
    expect(normalizeApexError(undefined).message).toBe('Unknown error');
  });

  it('passes through an existing Error instance', () => {
    const orig = new Error('original');
    expect(normalizeApexError(orig)).toBe(orig);
  });

  it('converts a plain string to an Error', () => {
    const err = normalizeApexError('something broke');
    expect(err.message).toBe('something broke');
  });

  it('extracts message from { body: { message } } (AuraHandledException shape)', () => {
    const err = normalizeApexError({ body: { message: 'Apex failure' } });
    expect(err.message).toBe('Apex failure');
  });

  it('defaults code to GATEWAY_ERROR when body message is plain string (no Apex-specific code)', () => {
    const err = normalizeApexError({ body: { message: 'plain' } });
    expect(err.code).toBe('GATEWAY_ERROR');
  });

  it('parses JSON body message envelope and extracts code and fieldErrors', () => {
    const envelope = JSON.stringify({
      message: 'Validation failed',
      code: 'FIELD_ERROR',
      fieldErrors: { Subject: ['is required'] },
    });
    const err = normalizeApexError({ body: { message: envelope } });
    expect(err.message).toBe('Validation failed');
    expect(err.code).toBe('FIELD_ERROR');
    expect(err.fieldErrors).toEqual({ Subject: ['is required'] });
  });

  it('stringifies non-message body when JSON parse fails', () => {
    const err = normalizeApexError({ body: { message: 'not-json{' } });
    expect(err.message).toBe('not-json{');
  });
});

// ---------------------------------------------------------------------------
// createFrontdoorScheduler — CONFIG-3
// ---------------------------------------------------------------------------
// Platform constraint: lwcReactConfigLoader._tryMount() can fire twice —
// once from the @wire cache hit and once from the network response. Without
// a guard, two setTimeout handles are created, only the second is stored in
// _frontdoorTimer, and the first is orphaned. disconnectedCallback cancels
// only the second, leaving the first to fire at T+720s on a disconnected
// component. createFrontdoorScheduler.start() always cancels any existing
// timer before scheduling a new one.

describe('createFrontdoorScheduler', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('[CONFIG-3] start() followed by stop() does not fire fetchUrl', async () => {
    const fetchUrl = vi.fn().mockResolvedValue('https://example.com/frontdoor');
    const onRefresh = vi.fn();
    const scheduler = createFrontdoorScheduler({ fetchUrl, onRefresh, intervalMs: 1000 });

    scheduler.start();
    scheduler.stop();
    await vi.runAllTimersAsync();

    expect(fetchUrl).not.toHaveBeenCalled();
  });

  it('[CONFIG-3] calling start() twice only produces one timer — no double-fire', async () => {
    const fetchUrl = vi.fn().mockResolvedValue('https://example.com/frontdoor');
    const onRefresh = vi.fn();
    const scheduler = createFrontdoorScheduler({ fetchUrl, onRefresh, intervalMs: 1000 });

    // Simulates _tryMount firing twice (wire cache + network)
    scheduler.start();
    scheduler.start();

    // Advance exactly one interval — both timers would have fired by now if orphaned
    await vi.advanceTimersByTimeAsync(1000);
    scheduler.stop(); // prevent further cycles

    // fetchUrl must be called exactly once, not twice
    expect(fetchUrl).toHaveBeenCalledTimes(1);
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });

  it('[CONFIG-3] fetchUrl result is forwarded to onRefresh', async () => {
    const freshUrl = 'https://example.com/frontdoor?token=abc';
    const fetchUrl = vi.fn().mockResolvedValue(freshUrl);
    const onRefresh = vi.fn();
    const scheduler = createFrontdoorScheduler({ fetchUrl, onRefresh, intervalMs: 500 });

    scheduler.start();
    await vi.advanceTimersByTimeAsync(500);
    scheduler.stop(); // prevent further cycles

    expect(onRefresh).toHaveBeenCalledWith(freshUrl);
  });

  it('[CONFIG-3] scheduler reschedules after a successful tick', async () => {
    const fetchUrl = vi.fn().mockResolvedValue('https://example.com/frontdoor');
    const onRefresh = vi.fn();
    const scheduler = createFrontdoorScheduler({ fetchUrl, onRefresh, intervalMs: 500 });

    scheduler.start();
    // First tick
    await vi.advanceTimersByTimeAsync(500);
    expect(fetchUrl).toHaveBeenCalledTimes(1);
    // Second tick (rescheduled after first success)
    await vi.advanceTimersByTimeAsync(500);
    expect(fetchUrl).toHaveBeenCalledTimes(2);

    scheduler.stop();
  });

  it('[CONFIG-3] scheduler STOPS cycling after fetchUrl rejects — token expiry is terminal', async () => {
    const fetchUrl = vi.fn().mockRejectedValue(new Error('session expired'));
    const onRefresh = vi.fn();
    const onError = vi.fn();
    const scheduler = createFrontdoorScheduler({ fetchUrl, onRefresh, intervalMs: 500, onError });

    scheduler.start();
    await vi.runAllTimersAsync();

    expect(onError).toHaveBeenCalledWith(expect.any(Error));
    // After error, no further ticks — onRefresh was never called
    expect(onRefresh).not.toHaveBeenCalled();
    // Advance time well past another cycle — fetchUrl must not be called again
    await vi.advanceTimersByTimeAsync(2000);
    expect(fetchUrl).toHaveBeenCalledTimes(1);
  });

  it('[CONFIG-3] stop() after disconnect does not throw even if called multiple times', () => {
    const scheduler = createFrontdoorScheduler({
      fetchUrl: vi.fn(),
      onRefresh: vi.fn(),
      intervalMs: 1000,
    });
    scheduler.start();
    expect(() => {
      scheduler.stop();
      scheduler.stop();
      scheduler.stop();
    }).not.toThrow();
  });
});
