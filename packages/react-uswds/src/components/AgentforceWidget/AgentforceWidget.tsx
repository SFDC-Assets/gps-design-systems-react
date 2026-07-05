/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  embedAgentforceClient,
  RenderingMode,
  type EmbedAgentforceClientResult,
  type StyleTokens,
} from '@salesforce/agentforce-conversation-client';
import { Alert } from '../Alert/Alert';

// ─── Types ─────────────────────────────────────────────────────────────────────

export type AgentforceWidgetMode = 'floating' | 'inline';

export interface AgentforceWidgetProps {
  /**
   * Short-lived frontdoor URL generated server-side via the UI Bridge API.
   *
   * SECURITY: Never generate this client-side. Obtain it from your backend.
   * The URL is scoped to one session and expires quickly.
   */
  frontdoorUrl: string;
  /** 18-character Agentforce agent ID from Setup → Agentforce Agents. */
  agentId: string;
  /** Salesforce org origin, e.g. "https://myorg.my.salesforce.com". */
  salesforceOrigin?: string;
  /** Connected App client ID from External Client App setup. */
  appId?: string;
  /** Human-readable label shown in the chat widget header. */
  agentLabel?: string;
  /** "floating" renders the FAB button; "inline" fills the container. */
  mode?: AgentforceWidgetMode;
  /** Width for inline mode. Number is treated as pixels. */
  width?: number | string;
  /** Height for inline mode. Number is treated as pixels. */
  height?: number | string;
  /**
   * Pre-computed styleTokens from useAccStyleTokens() or a custom mapping.
   * Passed directly to embedAgentforceClient as agentforceClientConfig.styleTokens.
   */
  styleTokens?: StyleTokens;
  /** Rendered while the SDK is initializing. Defaults to a plain text status message. */
  loadingSlot?: ReactNode;
  /** Called when the SDK signals ready (accready event). */
  onReady?: () => void;
  /** Called when the SDK signals an error. Overrides the built-in error Alert. */
  onError?: (message: string) => void;
}

// ─── State machine ─────────────────────────────────────────────────────────────

type Status = 'idle' | 'initializing' | 'ready' | 'error';

// ─── Component ─────────────────────────────────────────────────────────────────

/**
 * Embeds the Agentforce Conversation Client (ACC SDK) into the page using
 * USWDS-compatible loading and error states.
 *
 * The component manages the idle → initializing → ready | error lifecycle.
 * When `frontdoorUrl` is empty the widget stays idle. When it is provided
 * `embedAgentforceClient()` is called once; if it throws or the SDK fires an
 * error event the component renders an `<Alert variant="error">` instead.
 *
 * **Admin prerequisites** (outside React scope):
 * 1. Create an External Client App in Salesforce Setup.
 * 2. Add your domain to Trusted Domains for Inline Frames (type: Lightning Out).
 * 3. Build a backend route that generates `frontdoorUrl` via the UI Bridge API.
 * 4. Retrieve the 18-character agentId from Setup → Agentforce Agents.
 */
export function AgentforceWidget({
  frontdoorUrl,
  agentId,
  salesforceOrigin,
  appId,
  agentLabel,
  mode = 'floating',
  width,
  height,
  styleTokens,
  loadingSlot,
  onReady,
  onError,
}: AgentforceWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const embedRef = useRef<EmbedAgentforceClientResult | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!frontdoorUrl || !containerRef.current) return;
    if (embedRef.current) return; // already mounted

    setStatus('initializing');

    try {
      embedRef.current = embedAgentforceClient({
        container: containerRef.current,
        salesforceOrigin,
        appId,
        frontdoorUrl,
        agentforceClientConfig: {
          agentId,
          agentLabel,
          styleTokens,
          renderingConfig: {
            mode: mode === 'inline' ? RenderingMode.INLINE : RenderingMode.FLOATING,
            ...(mode === 'inline' && width != null ? { width } : {}),
            ...(mode === 'inline' && height != null ? { height } : {}),
          },
        },
        onReady: () => {
          setStatus('ready');
          onReady?.();
        },
        onError: (_err) => {
          // SECURITY (SEC-3A): Never include raw error details in the
          // user-facing message or onError callback. The SDK error object
          // may contain the frontdoorUrl or session token in its message.
          // A generic message prevents token exfiltration via the DOM.
          // See SECURITY.md §3 for the full token lifecycle threat model.
          const msg = 'Agentforce failed to load. Refresh the page or contact support.';
          setStatus('error');
          setErrorMessage(msg);
          onError?.(msg);
        },
      });
    } catch (_err) {
      // SECURITY (SEC-3A): The caught error may contain the frontdoorUrl
      // in its message (e.g. a failed network request URL). Never render
      // err.message to the DOM or pass it to onError. Generic message only.
      const msg = 'Agentforce failed to load. Refresh the page or contact support.';
      setStatus('error');
      setErrorMessage(msg);
      onError?.(msg);
    }

    // Cleanup: no public destroy API in the SDK. Clear injected iframe children,
    // null the ref, and reset state so a new frontdoorUrl triggers a fresh mount.
    return () => {
      embedRef.current = null;
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
      setStatus('idle');
      setErrorMessage('');
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frontdoorUrl]);

  return (
    <div data-testid="agentforce-widget">
      {status === 'error' && (
        <Alert
          variant="error"
          heading="Agentforce unavailable"
          body={errorMessage}
        />
      )}

      {status === 'initializing' && (loadingSlot ?? (
        <p className="usa-prose" aria-live="polite" aria-busy="true">
          Loading Agentforce…
        </p>
      ))}

      {/* The SDK appends its iframe into this div. Always rendered so the
          ref is available when the effect fires. */}
      <div ref={containerRef} data-testid="agentforce-widget-container" />
    </div>
  );
}
