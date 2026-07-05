/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';
import { AgentforceWidget } from '../AgentforceWidget';
import * as AccSdk from '@salesforce/agentforce-conversation-client';

// ── ACC SDK mock ──────────────────────────────────────────────────────────────
// embedAgentforceClient calls LightningOut APIs that are unavailable in jsdom.
// We replace the entire module with a controllable mock so tests can exercise
// the state machine without a real Salesforce org.

let mockOnReady: (() => void) | undefined;
let mockOnError: ((err: { type: string; detail: unknown }) => void) | undefined;
let mockEmbedShouldThrow = false;
let mockEmbedThrowMessage = '';

vi.mock('@salesforce/agentforce-conversation-client', () => ({
  RenderingMode: { INLINE: 'inline', FLOATING: 'floating' },
  embedAgentforceClient: vi.fn((opts) => {
    if (mockEmbedShouldThrow) {
      throw new Error(mockEmbedThrowMessage);
    }
    mockOnReady = opts?.onReady;
    mockOnError = opts?.onError;
    return { loApp: {}, chatClientComponent: document.createElement('div') };
  }),
}));

function wrapper({ children }: { children: React.ReactNode }) {
  return (
    <SfGpsDsUsGovProvider assetsBasePath="/assets">
      {children}
    </SfGpsDsUsGovProvider>
  );
}

beforeEach(() => {
  mockOnReady = undefined;
  mockOnError = undefined;
  mockEmbedShouldThrow = false;
  mockEmbedThrowMessage = '';
  vi.clearAllMocks();
});

// ── Idle state ────────────────────────────────────────────────────────────────

describe('AgentforceWidget — idle (no frontdoorUrl)', () => {
  it('renders the wrapper element without loading or error states', () => {
    render(
      <AgentforceWidget frontdoorUrl="" agentId="0Xx000000000001" />,
      { wrapper }
    );
    expect(screen.getByTestId('agentforce-widget')).toBeInTheDocument();
    expect(screen.queryByText(/loading agentforce/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

// ── Initializing state ────────────────────────────────────────────────────────

describe('AgentforceWidget — initializing', () => {
  it('shows default loading message while SDK initializes', () => {
    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/frontdoor"
        agentId="0Xx000000000001"
        salesforceOrigin="https://example.my.salesforce.com"
      />,
      { wrapper }
    );
    expect(screen.getByText(/loading agentforce/i)).toBeInTheDocument();
  });

  it('renders a custom loadingSlot when provided', () => {
    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/frontdoor"
        agentId="0Xx000000000001"
        salesforceOrigin="https://example.my.salesforce.com"
        loadingSlot={<span data-testid="custom-loader">Please wait…</span>}
      />,
      { wrapper }
    );
    expect(screen.getByTestId('custom-loader')).toBeInTheDocument();
    expect(screen.queryByText(/loading agentforce/i)).not.toBeInTheDocument();
  });
});

// ── Ready state ───────────────────────────────────────────────────────────────

describe('AgentforceWidget — ready', () => {
  it('hides the loading message after onReady fires', async () => {
    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/frontdoor"
        agentId="0Xx000000000001"
        salesforceOrigin="https://example.my.salesforce.com"
      />,
      { wrapper }
    );

    await act(async () => {
      mockOnReady?.();
    });

    expect(screen.queryByText(/loading agentforce/i)).not.toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('calls the onReady prop when SDK signals ready', async () => {
    const handleReady = vi.fn();
    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/frontdoor"
        agentId="0Xx000000000001"
        salesforceOrigin="https://example.my.salesforce.com"
        onReady={handleReady}
      />,
      { wrapper }
    );

    await act(async () => {
      mockOnReady?.();
    });

    expect(handleReady).toHaveBeenCalledTimes(1);
  });
});

// ── Error state ───────────────────────────────────────────────────────────────

describe('AgentforceWidget — error via SDK event', () => {
  it('renders an error Alert when the SDK fires an error event', async () => {
    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/frontdoor"
        agentId="0Xx000000000001"
        salesforceOrigin="https://example.my.salesforce.com"
      />,
      { wrapper }
    );

    await act(async () => {
      mockOnError?.({ type: 'lo.application.error', detail: 'network error' });
    });

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
    expect(screen.getByText(/agentforce unavailable/i)).toBeInTheDocument();
    // SEC-3A: error message must be generic — must NOT include raw SDK error type
    expect(screen.queryByText(/lo\.application\.error/i)).not.toBeInTheDocument();
    expect(screen.getByText(/refresh the page or contact support/i)).toBeInTheDocument();
  });

  it('calls the onError prop with the error message', async () => {
    const handleError = vi.fn();
    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/frontdoor"
        agentId="0Xx000000000001"
        salesforceOrigin="https://example.my.salesforce.com"
        onError={handleError}
      />,
      { wrapper }
    );

    await act(async () => {
      mockOnError?.({ type: 'lo.iframe.error', detail: 'load timeout' });
    });

    // SEC-3A: onError callback receives generic message, not raw SDK error type
    expect(handleError).toHaveBeenCalledWith(
      expect.stringContaining('Agentforce failed to load')
    );
    expect(handleError).not.toHaveBeenCalledWith(
      expect.stringContaining('lo.iframe.error')
    );
  });
});

describe('AgentforceWidget — error via embedAgentforceClient throw', () => {
  it('renders an error Alert when embedAgentforceClient throws', async () => {
    mockEmbedShouldThrow = true;
    mockEmbedThrowMessage = 'container not found';

    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/frontdoor"
        agentId="0Xx000000000001"
        salesforceOrigin="https://example.my.salesforce.com"
      />,
      { wrapper }
    );

    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
    // SEC-3A: raw error message must not appear in DOM — generic message only
    expect(screen.queryByText(/container not found/i)).not.toBeInTheDocument();
    expect(screen.getByText(/refresh the page or contact support/i)).toBeInTheDocument();
  });
});

// ── Props passthrough ─────────────────────────────────────────────────────────

describe('AgentforceWidget — SDK call arguments', () => {
  it('passes frontdoorUrl and agentId to embedAgentforceClient', () => {
    const mockEmbed = vi.mocked(AccSdk.embedAgentforceClient);

    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/fd"
        agentId="0Xx000000000AAA"
        salesforceOrigin="https://example.my.salesforce.com"
      />,
      { wrapper }
    );

    expect(mockEmbed).toHaveBeenCalledWith(
      expect.objectContaining({
        frontdoorUrl: 'https://example.com/fd',
        agentforceClientConfig: expect.objectContaining({
          agentId: '0Xx000000000AAA',
        }),
      })
    );
  });

  it('passes styleTokens to embedAgentforceClient', () => {
    const mockEmbed = vi.mocked(AccSdk.embedAgentforceClient);

    const tokens = { primaryColor: '#0050d8' };
    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/fd"
        agentId="0Xx000000000AAA"
        salesforceOrigin="https://example.my.salesforce.com"
        styleTokens={tokens}
      />,
      { wrapper }
    );

    expect(mockEmbed).toHaveBeenCalledWith(
      expect.objectContaining({
        agentforceClientConfig: expect.objectContaining({ styleTokens: tokens }),
      })
    );
  });

  // ── SEC-3A: error messages must never expose frontdoorUrl token in DOM ──────
  // If embedAgentforceClient throws an error whose message includes the
  // frontdoorUrl (e.g. a failed network request that includes the URL),
  // that error message must not reach the DOM. The token appearing in the DOM
  // is readable by any JavaScript on the page including browser extensions.
  // See SECURITY.md §3.

  it('[SEC-3A] error message rendered to DOM never contains frontdoorUrl token', async () => {
    const secretToken = 'SECRET_FRONTDOOR_SID_TOKEN_12345';
    const frontdoorUrl = `https://myorg.my.salesforce.com/frontdoor?sid=${secretToken}`;
    mockEmbedShouldThrow = true;
    mockEmbedThrowMessage = `Connection failed: request to ${frontdoorUrl} returned 401`;

    render(
      <AgentforceWidget frontdoorUrl={frontdoorUrl} agentId="0Xx000000000001" />,
      { wrapper }
    );

    // Wait for error state to render
    await waitFor(() =>
      expect(document.querySelector('.usa-alert--error')).toBeInTheDocument()
    );

    // Token must not appear anywhere in the rendered DOM
    expect(document.body.innerHTML).not.toContain(secretToken);
    expect(document.body.innerHTML).not.toContain(frontdoorUrl);
    expect(document.body.innerHTML).not.toContain('SECRET_FRONTDOOR');
  });

  it('[SEC-3A] catch-block error message does not include raw Error.message in DOM', async () => {
    const secretToken = 'ANOTHER_SECRET_TOKEN_XYZ';
    mockEmbedShouldThrow = true;
    mockEmbedThrowMessage = `Auth failed for token ${secretToken}`;

    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/fd"
        agentId="0Xx000000000001"
      />,
      { wrapper }
    );

    await waitFor(() =>
      expect(document.querySelector('.usa-alert--error')).toBeInTheDocument()
    );

    // The specific error message (which may contain sensitive data) must not
    // be present — only the generic user-facing message
    expect(document.body.innerHTML).not.toContain(secretToken);
    expect(document.body.innerHTML).not.toContain('ANOTHER_SECRET_TOKEN');
  });

  it('[SEC-3A] onError callback receives generic message, not raw error details', async () => {
    const secretToken = 'CALLBACK_SECRET_TOKEN';
    mockEmbedShouldThrow = true;
    mockEmbedThrowMessage = `Network error fetching ${secretToken}`;

    const onError = vi.fn();
    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/fd"
        agentId="0Xx000000000001"
        onError={onError}
      />,
      { wrapper }
    );

    await waitFor(() => expect(onError).toHaveBeenCalled());
    const receivedMessage = onError.mock.calls[0][0] as string;
    expect(receivedMessage).not.toContain(secretToken);
    expect(receivedMessage).not.toContain('CALLBACK_SECRET_TOKEN');
  });

  it('uses RenderingMode.INLINE when mode="inline"', () => {
    const mockEmbed = vi.mocked(AccSdk.embedAgentforceClient);

    render(
      <AgentforceWidget
        frontdoorUrl="https://example.com/fd"
        agentId="0Xx000000000AAA"
        salesforceOrigin="https://example.my.salesforce.com"
        mode="inline"
        width={400}
        height={600}
      />,
      { wrapper }
    );

    expect(mockEmbed).toHaveBeenCalledWith(
      expect.objectContaining({
        agentforceClientConfig: expect.objectContaining({
          renderingConfig: expect.objectContaining({ mode: 'inline' }),
        }),
      })
    );
  });
});
