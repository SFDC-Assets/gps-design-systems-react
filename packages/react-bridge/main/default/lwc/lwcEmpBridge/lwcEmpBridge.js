/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * lwcEmpBridge — subscribes to Salesforce Platform Events or Change Data
 * Capture (CDC) via lightning/empApi and pushes each message into the React
 * tree via the existing lwcReactConfigLoader._setReactProps() channel.
 *
 * ┌─────────────────────────────────────────────────────────────────────────┐
 * │  ARCHITECTURE NOTE — business logic belongs in the backend             │
 * │                                                                         │
 * │  This bridge is intentionally dumb: it subscribes, receives, and        │
 * │  forwards. It does NOT inspect event payloads or make decisions.         │
 * │                                                                         │
 * │  All conditional logic, validation, and orchestration must live in      │
 * │  Salesforce backend layers:                                             │
 * │    Layer 1 — Validation Rules, Required Fields, Duplicate Rules        │
 * │    Layer 2 — Flows (Triggered), Process Builder, Approval Processes    │
 * │    Layer 3 — Apex Triggers, @InvocableMethod, Queueable/Batch Apex     │
 * │                                                                         │
 * │  A button click in React must only call gateway.post(resource, data).   │
 * │  The backend decides what happens next. The Platform Event / CDC        │
 * │  subscription is how React learns that the backend finished.           │
 * └─────────────────────────────────────────────────────────────────────────┘
 *
 * USAGE
 *
 *   In a design-system subclass of lwcReactConfigLoader:
 *
 *     import LwcReactConfigLoader from 'c/lwcReactConfigLoader';
 *     import LwcEmpBridge from 'c/lwcEmpBridge';
 *
 *     export default class MyConfigLoader extends LwcReactConfigLoader {
 *       // ...
 *
 *       connectedCallback() {
 *         super.connectedCallback();
 *
 *         this._empBridge = new LwcEmpBridge({
 *           channels: [
 *             '/event/CaseUpdate__e',
 *             '/data/CaseChangeEvent',
 *           ],
 *           replayId: -1,              // -1 = new events only, -2 = replay all
 *           onEvent: (envelope) => {
 *             // Business logic lives in the backend — this only forwards.
 *             this._setReactProps({ __emp__: envelope });
 *           },
 *           onError: (err) => {
 *             console.error('[lwcEmpBridge] empApi error:', err);
 *           },
 *         });
 *         this._empBridge.connect();
 *       }
 *
 *       disconnectedCallback() {
 *         this._empBridge?.disconnect();
 *         super.disconnectedCallback();
 *       }
 *     }
 *
 *   On the React side, pass `__emp__` as a prop and use usePlatformEvent:
 *
 *     function CaseStatusCard({ __emp__: empEnvelope }) {
 *       usePlatformEvent({
 *         envelope: empEnvelope,
 *         channel: '/event/CaseUpdate__e',
 *         onEvent: (payload) => {
 *           queryClient.invalidateQueries({ queryKey: ['case', payload.CaseId__c] });
 *         },
 *       });
 *       // ...
 *     }
 *
 * CHANNEL REFERENCE
 *   Platform Events : /event/ApiName__e
 *   CDC objects      : /data/ApiName__ChangeEvent  (standard: /data/CaseChangeEvent)
 *   Streaming API v1 : /topic/MyPushTopic  (legacy — prefer Platform Events)
 *
 * REPLAY OPTIONS
 *   -1  New events only (default — most common for live UI updates)
 *   -2  Replay from the earliest retained event (24h window)
 *   n   Replay from a specific replayId (durable subscriber pattern)
 */
import { subscribe, unsubscribe, onError, isEmpEnabled } from 'lightning/empApi';

/**
 * @typedef {Object} EmpBridgeOptions
 * @property {string[]} channels - Platform Event / CDC channels to subscribe to.
 * @property {number} [replayId=-1] - empApi replay option: -1 (new), -2 (all), or a specific id.
 * @property {function} onEvent - Called with the raw empApi envelope for each event.
 * @property {function} [onError] - Called with any empApi error.
 */

export default class LwcEmpBridge {
  _channels;
  _replayId;
  _onEvent;
  _onError;
  _subscriptions = [];
  _connected = false;

  constructor({ channels, replayId = -1, onEvent, onError: onErr }) {
    this._channels = channels ?? [];
    this._replayId = replayId;
    this._onEvent = onEvent;
    this._onError = onErr ?? (() => {});
  }

  async connect() {
    if (this._connected) return;

    const enabled = await isEmpEnabled();
    if (!enabled) {
      // Running outside a Lightning context (e.g. local dev). Silently skip —
      // the React tree works correctly with no events; UI degrades gracefully.
      return;
    }

    // Register a single error handler for all subscriptions on this bridge.
    onError((error) => {
      this._onError(error);
    });

    await Promise.all(
      this._channels.map(async (channel) => {
        const sub = await subscribe(channel, this._replayId, (envelope) => {
          // Forward the raw envelope — no inspection, no logic, no filtering.
          // All decisions happen in the backend that published the event.
          this._onEvent(envelope);
        });
        this._subscriptions.push(sub);
      })
    );

    this._connected = true;
  }

  async disconnect() {
    if (!this._connected) return;
    await Promise.all(
      this._subscriptions.map((sub) => unsubscribe(sub, () => {}))
    );
    this._subscriptions = [];
    this._connected = false;
  }
}
