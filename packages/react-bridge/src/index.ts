/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * @sfgps-ds/react-bridge — platform infrastructure
 * Design-system-agnostic gateway, config, and serialization utilities.
 */

// ─── Gateway ──────────────────────────────────────────────────────────────────
export {
  GatewayProvider,
  useGateway,
  useGatewayQuery,
  useGatewayMutation,
} from './gateway/GatewayProvider';
export type { } from './gateway/GatewayProvider';

export { createLwcCallbackGateway } from './gateway/LwcCallbackGateway';
export { MockGateway } from './gateway/MockGateway';
export { createGraphQLGateway, relayEdges, sfValue } from './gateway/GraphQLGateway';

export type {
  Gateway,
  GatewayRequest,
  GatewayResponse,
  GatewayError,
} from './gateway/types';

// ─── Config ───────────────────────────────────────────────────────────────────
export {
  AppConfigProvider,
  AppConfigContext,
  AppConfigSchema,
  BasePlatformConfigSchema,
  useConfig,
  useFeatureFlag,
} from './config/AppConfigProvider';
export type {
  AppConfig,
  BasePlatformConfig,
} from './config/AppConfigProvider';

// ─── Wizard (Zustand store + RHF step hook) ───────────────────────────────────
export { createWizardStore } from './wizard/createWizardStore';
export type { WizardStore } from './wizard/createWizardStore';
export { useWizardStep } from './wizard/useWizardStep';
export type { UseWizardStepOptions, UseWizardStepResult } from './wizard/useWizardStep';

// ─── Pub/Sub ──────────────────────────────────────────────────────────────────
export { usePlatformEvent } from './pubsub/usePlatformEvent';
export type { EmpEnvelope, UsePlatformEventOptions, UsePlatformEventResult } from './pubsub/usePlatformEvent';

// ─── Utils ────────────────────────────────────────────────────────────────────
export { stripProxy } from './utils/stripProxy';
export { safeHtml, resetPurifier } from './utils/safeHtml';
export { sanitizeHref } from './utils/sanitizeHref';
