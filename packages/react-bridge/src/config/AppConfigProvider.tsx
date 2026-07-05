/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * AppConfigProvider — typed configuration context for ps-uswds-react
 * consumers. Validates the host-app-supplied config object with Zod and
 * surfaces it through React context.  In non-production environments a
 * validation failure throws so developers see the problem immediately; in
 * production it logs a warning and falls back to safe defaults.
 */
import { z } from 'zod';
import { createContext, useContext, type ReactNode } from 'react';

// ---------------------------------------------------------------------------
// Schema & derived type
// ---------------------------------------------------------------------------

// Base schema — truly agnostic to design system or Salesforce product.
// Future design systems extend this rather than importing AppConfigSchema.
export const BasePlatformConfigSchema = z.object({
  // orgId and userId have .default('') so AppConfigSchema.parse({}) succeeds
  // in the production fallback path — previously these were plain z.string()
  // with no default, causing the fallback to throw a second ZodError and
  // silently unmount the entire application tree (CONFIG-1 fix).
  orgId: z.string().default(''),
  userId: z.string().default(''),
  userLocale: z.string().default('en-US'),
  isProduction: z.boolean().default(false),
  // Apex serialization may produce undefined values in a record (missing keys
  // treated as undefined rather than false). Coerce undefined → false so the
  // schema accepts real org config without throwing a validation error.
  featureFlags: z.record(z.boolean().optional().transform((v) => v ?? false)).default({}),
});

export type BasePlatformConfig = z.infer<typeof BasePlatformConfigSchema>;

// USWDS/Agentforce-specific extension.
// Contains fields only relevant to the Salesforce Agentforce product.
export const AppConfigSchema = BasePlatformConfigSchema.extend({
  agentforceAgentId: z.string().nullable().default(null),
});

export type AppConfig = z.infer<typeof AppConfigSchema>;

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

export const AppConfigContext = createContext<AppConfig | null>(null);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function AppConfigProvider({
  config,
  children,
}: {
  config: unknown;
  children: ReactNode;
}) {
  const result = AppConfigSchema.safeParse(config);

  let validated: AppConfig;

  if (!result.success) {
    if (process.env.NODE_ENV !== 'production') {
      throw new Error(
        'AppConfig validation failed: ' + result.error.message
      );
    } else {
      console.warn(
        '[AppConfigProvider] Config validation failed; using safe defaults. ' +
        'Check the config data source (e.g. AppConfigController) — orgId and userId must be returned.',
        result.error.message
      );
      // Construct defaults directly — never call AppConfigSchema.parse() here,
      // which would throw again if required fields are absent (CONFIG-1 fix).
      // All fields now have schema-level defaults, but this explicit object
      // documents the intent and is immune to future schema changes.
      validated = {
        orgId: '',
        userId: '',
        userLocale: 'en-US',
        isProduction: false,
        featureFlags: {},
        agentforceAgentId: null,
      };
    }
  } else {
    validated = result.data;
  }

  return (
    <AppConfigContext.Provider value={validated}>
      {children}
    </AppConfigContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

export function useConfig(): AppConfig {
  const ctx = useContext(AppConfigContext);
  if (ctx === null) {
    throw new Error('useConfig must be used inside AppConfigProvider');
  }
  return ctx;
}

export function useFeatureFlag(flag: string): boolean {
  const { featureFlags } = useConfig();
  return featureFlags[flag] ?? false;
}
