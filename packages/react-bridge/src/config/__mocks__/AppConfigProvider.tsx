/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Manual mock of AppConfigProvider for use in Vitest / Jest test suites.
 * Import this file directly when you need a zero-config provider wrapper
 * (e.g. in component tests that merely need the context to exist but don't
 * care about real validation or feature-flag resolution).
 *
 * Uses the same AppConfigContext instance as the real module so that
 * components under test can read from context without modification.
 */
import { type ReactNode } from 'react';
import { AppConfigContext, type AppConfig } from '../AppConfigProvider';

// ---------------------------------------------------------------------------
// Stable mock config fixture
// ---------------------------------------------------------------------------

export const mockConfig: AppConfig = {
  orgId: '00D_MOCK_0000001',
  userId: '005_MOCK_0000001',
  userLocale: 'en-US',
  isProduction: false,
  featureFlags: {
    newDashboard: true,
    betaSearch: false,
  },
  agentforceAgentId: null,
};

// ---------------------------------------------------------------------------
// Provider — wraps children with the mock config value
// ---------------------------------------------------------------------------

export function AppConfigProvider({ children }: { children?: ReactNode }) {
  return (
    <AppConfigContext.Provider value={mockConfig}>
      {children}
    </AppConfigContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hooks — return mockConfig directly; no context lookup overhead
// ---------------------------------------------------------------------------

export function useConfig(): AppConfig {
  return mockConfig;
}

export function useFeatureFlag(flag: string): boolean {
  return mockConfig.featureFlags[flag] ?? false;
}
