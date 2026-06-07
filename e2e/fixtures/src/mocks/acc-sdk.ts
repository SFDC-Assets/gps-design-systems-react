/*
 * Mock for @salesforce/agentforce-conversation-client used in the E2E fixture app.
 *
 * The real SDK calls LightningOut APIs that require a live Salesforce org.
 * This stub fires onReady immediately for "mock-valid" frontdoorUrls and
 * onError for "mock-error", letting Playwright tests exercise all widget states.
 */
export const RenderingMode = Object.freeze({
  INLINE: 'inline',
  FLOATING: 'floating',
} as const);

export type RenderingModeValue = 'inline' | 'floating';
export type StyleTokens = Record<string, string>;

export interface EmbedAgentforceClientOptions {
  container: string | HTMLElement;
  salesforceOrigin?: string;
  appId?: string;
  frontdoorUrl?: string;
  sitePrefix?: string;
  agentforceClientConfig?: Record<string, unknown>;
  onReady?: (detail: unknown) => void;
  onError?: (err: { type: string; detail: unknown }) => void;
}

export interface EmbedAgentforceClientResult {
  loApp: object;
  chatClientComponent: HTMLElement;
}

export function embedAgentforceClient(
  options?: EmbedAgentforceClientOptions | null
): EmbedAgentforceClientResult {
  const container =
    options?.container instanceof HTMLElement
      ? options.container
      : typeof options?.container === 'string'
      ? document.querySelector<HTMLElement>(options.container)
      : null;

  if (!container) {
    throw new Error('acc-sdk mock: container not found');
  }

  const stub = document.createElement('div');
  stub.className = 'acc-frame acc-mock-stub';
  stub.setAttribute('data-testid', 'acc-sdk-stub');
  stub.textContent = 'Agentforce widget (mock)';
  container.classList.add('acc-container');
  container.appendChild(stub);

  const { frontdoorUrl, onReady, onError } = options ?? {};

  // Simulate async SDK initialization
  setTimeout(() => {
    if (frontdoorUrl === 'mock-error') {
      onError?.({ type: 'lo.application.error', detail: 'mock error triggered' });
    } else if (frontdoorUrl) {
      onReady?.(null);
    }
  }, 50);

  return { loApp: {}, chatClientComponent: stub };
}
