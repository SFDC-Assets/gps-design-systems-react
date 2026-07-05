/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * usePlatformEvent — subscribe to Salesforce Platform Events or Change Data
 * Capture (CDC) events from a React component.
 *
 * ┌─────────────────────────────────────────────────────────────────────────┐
 * │  ARCHITECTURE                                                           │
 * │                                                                         │
 * │  React cannot import lightning/empApi — it runs outside the LWC DOM.   │
 * │  The bridge works through the existing props channel:                   │
 * │                                                                         │
 * │    empApi (LWC)                                                         │
 * │      └─ subscribe('/event/CaseUpdate__e', ...) ──► onMessage callback  │
 * │           └─ lwcEmpBridge._setReactProps({ __emp__: envelope })        │
 * │                └─ sfGpsDsReactMount re-renders with new reactProps      │
 * │                     └─ usePlatformEvent reads props.__emp__             │
 * │                          └─ calls user's onEvent handler                │
 * │                                                                         │
 * │  Business logic MUST live in the backend (Flows, Triggers, Apex).      │
 * │  React components only pass data forward and react to events —         │
 * │  they never validate, decide, or orchestrate on their own.             │
 * └─────────────────────────────────────────────────────────────────────────┘
 *
 * USAGE
 *   // In a design-system subclass of lwcReactConfigLoader, override
 *   // _buildRoutes() to subscribe via lwcEmpBridge and push events as props:
 *   //
 *   //   this._setReactProps({ __emp__: envelope });
 *   //
 *   // Then in the React component:
 *
 *   interface CaseUpdatePayload {
 *     CaseId__c: string;
 *     Status__c: string;
 *     Subject__c: string;
 *   }
 *
 *   function CaseStatusCard({ __emp__: empEnvelope }: CaseStatusCardProps) {
 *     const { status } = usePlatformEvent<CaseUpdatePayload>({
 *       envelope: empEnvelope,
 *       channel: '/event/CaseUpdate__e',
 *       onEvent: (payload) => {
 *         queryClient.invalidateQueries({ queryKey: ['case', payload.CaseId__c] });
 *       },
 *     });
 *     return <StatusBadge status={status} />;
 *   }
 *
 * TESTING (MockGateway path)
 *   Simulate an event by passing a well-formed envelope as a prop:
 *
 *   devGateway.on('emp.simulate', async (_p, body) => {
 *     return body; // echo the test envelope back as a gateway response
 *   });
 *
 *   // In the test or showcase:
 *   setEnvelope({ channel: '/event/CaseUpdate__e', data: { payload: { CaseId__c: '500...' } } });
 */
import { useEffect, useRef, useState } from 'react';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

/**
 * The envelope shape pushed by lwcEmpBridge via _setReactProps.
 * Mirrors the empApi subscribe() message shape.
 */
export interface EmpEnvelope<T = Record<string, unknown>> {
  channel: string;
  data: {
    event: { replayId: number };
    payload: T;
  };
}

export interface UsePlatformEventOptions<T> {
  /**
   * The envelope object from `props.__emp__` (or whatever prop key the LWC
   * host uses). When undefined (component is running outside a UIBundle, or
   * no event has arrived yet), the hook is a no-op.
   */
  envelope: EmpEnvelope<T> | undefined;
  /**
   * The Platform Event or CDC channel this component cares about.
   * Example: '/event/CaseUpdate__e', '/data/CaseChangeEvent'
   * Events from other channels are silently ignored — the same props channel
   * can carry events from multiple subscriptions without cross-contamination.
   */
  channel: string;
  /**
   * Called once per new event. Must NOT mutate component state directly —
   * update state by calling a React state setter or a TanStack Query
   * invalidation inside this callback. The callback is stable across renders
   * via a ref, so it always has access to the latest closure values.
   */
  onEvent: (payload: T, replayId: number) => void;
}

export interface UsePlatformEventResult {
  /** replayId of the last processed event, or null if none received yet. */
  lastReplayId: number | null;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function usePlatformEvent<T = Record<string, unknown>>({
  envelope,
  channel,
  onEvent,
}: UsePlatformEventOptions<T>): UsePlatformEventResult {
  // Keep onEvent stable — always call the latest version without re-subscribing.
  const onEventRef = useRef(onEvent);
  useEffect(() => { onEventRef.current = onEvent; });

  // Track the last processed replayId so duplicate deliveries are dropped.
  // empApi guarantees at-least-once delivery; replayId is monotonically
  // increasing per channel, so strict equality is a safe dedup key.
  // State (not ref) so the return value reflects updates synchronously
  // within the same render cycle that processes the effect.
  const [lastReplayId, setLastReplayId] = useState<number | null>(null);
  const lastReplayIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!envelope) return;
    if (envelope.channel !== channel) return;

    const { replayId } = envelope.data.event;
    if (replayId === lastReplayIdRef.current) return; // duplicate — drop

    lastReplayIdRef.current = replayId;
    setLastReplayId(replayId);
    onEventRef.current(envelope.data.payload, replayId);
  }, [envelope, channel]);

  return { lastReplayId };
}
