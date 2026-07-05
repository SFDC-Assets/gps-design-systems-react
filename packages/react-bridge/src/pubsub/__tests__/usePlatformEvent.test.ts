/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { renderHook, act } from '@testing-library/react';
import { usePlatformEvent } from '../usePlatformEvent';
import type { EmpEnvelope } from '../usePlatformEvent';

interface TestPayload {
  CaseId__c: string;
  Status__c: string;
}

function makeEnvelope(
  channel: string,
  payload: TestPayload,
  replayId = 1
): EmpEnvelope<TestPayload> {
  return {
    channel,
    data: { event: { replayId }, payload },
  };
}

const CHANNEL = '/event/CaseUpdate__e';
const PAYLOAD: TestPayload = { CaseId__c: '500xx', Status__c: 'Working' };

describe('usePlatformEvent', () => {
  it('does nothing when envelope is undefined', () => {
    const onEvent = vi.fn();
    renderHook(() =>
      usePlatformEvent({ envelope: undefined, channel: CHANNEL, onEvent })
    );
    expect(onEvent).not.toHaveBeenCalled();
  });

  it('calls onEvent when a matching envelope arrives', () => {
    const onEvent = vi.fn();
    const envelope = makeEnvelope(CHANNEL, PAYLOAD);
    renderHook(() =>
      usePlatformEvent({ envelope, channel: CHANNEL, onEvent })
    );
    expect(onEvent).toHaveBeenCalledOnce();
    expect(onEvent).toHaveBeenCalledWith(PAYLOAD, 1);
  });

  it('ignores envelopes from a different channel', () => {
    const onEvent = vi.fn();
    const envelope = makeEnvelope('/event/OtherEvent__e', PAYLOAD);
    renderHook(() =>
      usePlatformEvent({ envelope, channel: CHANNEL, onEvent })
    );
    expect(onEvent).not.toHaveBeenCalled();
  });

  it('drops duplicate replayIds (at-least-once delivery dedup)', () => {
    const onEvent = vi.fn();
    const envelope = makeEnvelope(CHANNEL, PAYLOAD, 42);
    const { rerender } = renderHook(
      ({ env }) =>
        usePlatformEvent({ envelope: env, channel: CHANNEL, onEvent }),
      { initialProps: { env: envelope } }
    );
    // Re-render with the same envelope object reference — same replayId
    rerender({ env: { ...envelope } });
    expect(onEvent).toHaveBeenCalledOnce();
  });

  it('fires for a new replayId after a duplicate', () => {
    const onEvent = vi.fn();
    const first = makeEnvelope(CHANNEL, PAYLOAD, 1);
    const second = makeEnvelope(CHANNEL, { CaseId__c: '500xx', Status__c: 'Closed' }, 2);
    const { rerender } = renderHook(
      ({ env }) =>
        usePlatformEvent({ envelope: env, channel: CHANNEL, onEvent }),
      { initialProps: { env: first } }
    );
    rerender({ env: second });
    expect(onEvent).toHaveBeenCalledTimes(2);
    expect(onEvent).toHaveBeenNthCalledWith(2, second.data.payload, 2);
  });

  it('always calls the latest onEvent closure (no stale ref)', () => {
    let counter = 0;
    const { rerender } = renderHook(
      ({ env, cb }) =>
        usePlatformEvent({ envelope: env, channel: CHANNEL, onEvent: cb }),
      {
        initialProps: {
          env: makeEnvelope(CHANNEL, PAYLOAD, 1),
          cb: () => { counter = 10; },
        },
      }
    );
    // Re-render with updated callback but same envelope (no new event)
    act(() => {
      rerender({
        env: makeEnvelope(CHANNEL, PAYLOAD, 2),
        cb: () => { counter = 99; },
      });
    });
    expect(counter).toBe(99);
  });

  it('returns lastReplayId after processing an event', () => {
    const { result } = renderHook(() =>
      usePlatformEvent({
        envelope: makeEnvelope(CHANNEL, PAYLOAD, 7),
        channel: CHANNEL,
        onEvent: vi.fn(),
      })
    );
    expect(result.current.lastReplayId).toBe(7);
  });

  it('returns null lastReplayId when no envelope has arrived', () => {
    const { result } = renderHook(() =>
      usePlatformEvent({ envelope: undefined, channel: CHANNEL, onEvent: vi.fn() })
    );
    expect(result.current.lastReplayId).toBeNull();
  });

  // Gap 7: multi-channel isolation — two subscribers on the same __emp__ prop
  // In production, lwcEmpBridge pushes all subscriptions through one prop key.
  // A subscriber for channel A must not fire when a channel B envelope arrives.
  it('two subscribers on the same prop only fire for their respective channels', () => {
    const onCaseUpdate = vi.fn();
    const onCdcChange = vi.fn();

    const caseEnvelope = makeEnvelope('/event/CaseUpdate__e', { Status__c: 'Closed' }, 1);

    // Render both hooks with the same envelope
    renderHook(() => {
      usePlatformEvent({ envelope: caseEnvelope, channel: '/event/CaseUpdate__e', onEvent: onCaseUpdate });
      usePlatformEvent({ envelope: caseEnvelope, channel: '/data/CaseChangeEvent', onEvent: onCdcChange });
    });

    expect(onCaseUpdate).toHaveBeenCalledOnce();
    expect(onCdcChange).not.toHaveBeenCalled();
  });
});
