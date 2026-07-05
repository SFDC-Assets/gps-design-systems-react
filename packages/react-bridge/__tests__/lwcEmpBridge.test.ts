/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Unit tests for lwcEmpBridge.
 *
 * lightning/empApi cannot run in Node — it is aliased in vitest.config.ts to
 * __mocks__/empApiMock.js, which exports vi.fn() stubs. Tests reset and
 * reconfigure those stubs in beforeEach.
 */
import * as empApi from 'lightning/empApi';
import LwcEmpBridge from '../main/default/lwc/lwcEmpBridge/lwcEmpBridge.js';

const mockSubscribe   = vi.mocked(empApi.subscribe);
const mockUnsubscribe = vi.mocked(empApi.unsubscribe);
const mockOnError     = vi.mocked(empApi.onError);
const mockIsEnabled   = vi.mocked(empApi.isEmpEnabled);

const CHANNEL = '/event/CaseUpdate__e';

function makeEnvelope(channel: string, payload: Record<string, unknown>, replayId = 1) {
  return { channel, data: { event: { replayId }, payload } };
}

beforeEach(() => {
  vi.resetAllMocks();
  mockIsEnabled.mockResolvedValue(true);
  mockSubscribe.mockImplementation((channel: string) =>
    Promise.resolve({ channel, id: `sub-${channel}` })
  );
  mockUnsubscribe.mockResolvedValue(undefined);
  mockOnError.mockImplementation(() => {});
});

describe('lwcEmpBridge', () => {
  it('does not subscribe when isEmpEnabled returns false', async () => {
    mockIsEnabled.mockResolvedValue(false);
    const bridge = new LwcEmpBridge({ channels: [CHANNEL], onEvent: vi.fn() });
    await bridge.connect();
    expect(mockSubscribe).not.toHaveBeenCalled();
  });

  it('subscribes to all requested channels on connect', async () => {
    const bridge = new LwcEmpBridge({
      channels: [CHANNEL, '/data/CaseChangeEvent'],
      onEvent: vi.fn(),
    });
    await bridge.connect();
    expect(mockSubscribe).toHaveBeenCalledTimes(2);
    expect(mockSubscribe).toHaveBeenCalledWith(CHANNEL, -1, expect.any(Function));
    expect(mockSubscribe).toHaveBeenCalledWith('/data/CaseChangeEvent', -1, expect.any(Function));
  });

  it('uses the provided replayId', async () => {
    const bridge = new LwcEmpBridge({ channels: [CHANNEL], replayId: -2, onEvent: vi.fn() });
    await bridge.connect();
    expect(mockSubscribe).toHaveBeenCalledWith(CHANNEL, -2, expect.any(Function));
  });

  it('forwards the raw envelope to onEvent without modification', async () => {
    const onEvent = vi.fn();
    const bridge = new LwcEmpBridge({ channels: [CHANNEL], onEvent });
    await bridge.connect();

    const empCallback = mockSubscribe.mock.calls[0][2] as (e: unknown) => void;
    const envelope = makeEnvelope(CHANNEL, { Status__c: 'Closed' });
    empCallback(envelope);

    expect(onEvent).toHaveBeenCalledOnce();
    expect(onEvent).toHaveBeenCalledWith(envelope);
  });

  it('does not subscribe twice when connect() is called twice', async () => {
    const bridge = new LwcEmpBridge({ channels: [CHANNEL], onEvent: vi.fn() });
    await bridge.connect();
    await bridge.connect();
    expect(mockSubscribe).toHaveBeenCalledOnce();
  });

  it('unsubscribes all channels on disconnect', async () => {
    const bridge = new LwcEmpBridge({
      channels: [CHANNEL, '/data/CaseChangeEvent'],
      onEvent: vi.fn(),
    });
    await bridge.connect();
    await bridge.disconnect();
    expect(mockUnsubscribe).toHaveBeenCalledTimes(2);
  });

  it('registers an onError handler with empApi', async () => {
    const bridge = new LwcEmpBridge({ channels: [CHANNEL], onEvent: vi.fn() });
    await bridge.connect();
    expect(mockOnError).toHaveBeenCalledOnce();
    expect(mockOnError).toHaveBeenCalledWith(expect.any(Function));
  });

  it('calls user onError when empApi fires an error', async () => {
    const userOnError = vi.fn();
    const bridge = new LwcEmpBridge({ channels: [CHANNEL], onEvent: vi.fn(), onError: userOnError });
    await bridge.connect();

    const errorHandler = mockOnError.mock.calls[0][0] as (e: unknown) => void;
    errorHandler({ message: 'stream closed' });
    expect(userOnError).toHaveBeenCalledWith({ message: 'stream closed' });
  });

  it('disconnect is safe to call before connect', async () => {
    const bridge = new LwcEmpBridge({ channels: [], onEvent: vi.fn() });
    await expect(bridge.disconnect()).resolves.toBeUndefined();
    expect(mockUnsubscribe).not.toHaveBeenCalled();
  });

  // Gap 8: onEvent fires after disconnect() is called (race condition safety)
  // empApi may deliver a message while disconnect() is in progress. The bridge
  // must not throw — the React component handles its own cleanup via useEffect.
  it('onEvent called after disconnect() does not throw', async () => {
    const onEvent = vi.fn();
    const bridge = new LwcEmpBridge({ channels: [CHANNEL], onEvent });
    await bridge.connect();

    const empCallback = mockSubscribe.mock.calls[0][2] as (e: unknown) => void;

    // Disconnect first, then simulate a late-arriving message
    await bridge.disconnect();
    expect(() => empCallback(makeEnvelope(CHANNEL, { Status__c: 'Closed' }))).not.toThrow();
  });

  // Gap 9: empty channels array connects without calling subscribe
  it('connect() with empty channels array does not call subscribe', async () => {
    const bridge = new LwcEmpBridge({ channels: [], onEvent: vi.fn() });
    await bridge.connect();
    expect(mockSubscribe).not.toHaveBeenCalled();
  });
});
