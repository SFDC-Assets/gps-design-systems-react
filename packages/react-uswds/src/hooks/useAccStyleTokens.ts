/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useMemo } from 'react';
import type { StyleTokens } from '@salesforce/agentforce-conversation-client';

/**
 * USWDS CSS custom property → ACC StyleTokens key mapping.
 *
 * ACC SDK token names are camelCase strings passed to embedAgentforceClient()
 * as the `agentforceClientConfig.styleTokens` object. USWDS exposes design
 * tokens as CSS custom properties on :root. This map bridges the two.
 *
 * Verified against @salesforce/agentforce-conversation-client@10.6.2.
 * Token names change between ACC SDK releases — re-verify after upgrades.
 */
const TOKEN_MAP: Record<string, string> = {
  // Primary brand colour — used for the floating FAB, send button, and link text
  '--theme-color-primary':              'primaryColor',
  '--theme-color-primary-dark':         'primaryColorDark',
  '--theme-color-primary-light':        'primaryColorLight',
  // UI surface colours
  '--theme-color-base-lightest':        'backgroundColor',
  '--theme-color-base-ink':             'textColor',
  '--theme-color-base':                 'borderColor',
  // Interactive states
  '--theme-color-primary-vivid':        'accentColor',
  '--theme-color-secondary':            'secondaryColor',
  '--theme-color-secondary-dark':       'secondaryColorDark',
  // Typography
  '--theme-font-sans':                  'fontFamily',
  '--theme-body-font-size':             'fontSize',
  // Status colours (used for error / warning inline messages)
  '--theme-color-error':                'errorColor',
  '--theme-color-warning':              'warningColor',
  '--theme-color-success':              'successColor',
};

/**
 * Reads USWDS CSS custom properties and returns a `StyleTokens` object
 * suitable for passing to `embedAgentforceClient()` as
 * `agentforceClientConfig.styleTokens`.
 *
 * Note: USWDS 3.x compiles design tokens to static CSS values at build time.
 * The `--theme-*` properties in TOKEN_MAP are only present when the consumer
 * has applied a custom USWDS theme build that re-exposes tokens as CSS custom
 * properties. The stock uswds.min.css ships no :root custom property block,
 * so this hook returns an empty object (or only overrides) in default setups.
 *
 * @param overrides    Optional token overrides that take precedence over any
 *                     computed values.
 * @param scopeElement Element to read computed styles from. Defaults to
 *                     `document.documentElement` (:root). Pass
 *                     `this.template.host` from the LWC host component to
 *                     read from the shadow host instead of the global root —
 *                     important on pages where multiple design systems each
 *                     set their own custom properties on their shadow host.
 */
export function useAccStyleTokens(
  overrides?: StyleTokens,
  scopeElement?: Element
): StyleTokens {
  return useMemo(() => {
    const target = scopeElement ?? (
      typeof window !== 'undefined' ? document.documentElement : null
    );
    const computed = target ? window.getComputedStyle(target) : null;

    const tokens: StyleTokens = {};

    for (const [cssVar, accKey] of Object.entries(TOKEN_MAP)) {
      const value = computed?.getPropertyValue(cssVar).trim();
      if (value) {
        tokens[accKey] = value;
      }
    }

    return overrides ? { ...tokens, ...overrides } : tokens;
  // Re-compute when overrides or scopeElement reference changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(overrides), scopeElement]);
}
