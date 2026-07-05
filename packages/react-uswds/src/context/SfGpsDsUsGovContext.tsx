/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { createContext, useContext, type ReactNode } from 'react';

export interface SfGpsDsUsGovContextValue {
  /** Base URL for static assets (fonts, sprite, icons). */
  assetsBasePath: string;
  /** Whether the page is being rendered in an Experience Builder preview. */
  isPreview: boolean;
  /** BCP-47 locale string used for date/number formatting (e.g. "en-US"). */
  userLocale?: string;
}

const defaultValue: SfGpsDsUsGovContextValue = {
  assetsBasePath: '',
  isPreview: false,
};

export const SfGpsDsUsGovContext =
  createContext<SfGpsDsUsGovContextValue>(defaultValue);

export interface SfGpsDsUsGovProviderProps {
  /** URL root for the sfGpsDsUsGovAssets static resource directory. */
  assetsBasePath: string;
  isPreview?: boolean;
  /** BCP-47 locale string used for date/number formatting (e.g. "en-US"). */
  userLocale?: string;
  children: ReactNode;
}

export function SfGpsDsUsGovProvider({
  assetsBasePath,
  isPreview = false,
  userLocale,
  children,
}: SfGpsDsUsGovProviderProps) {
  return (
    <SfGpsDsUsGovContext.Provider value={{ assetsBasePath, isPreview, userLocale }}>
      {children}
    </SfGpsDsUsGovContext.Provider>
  );
}

export function useSfGpsDsUsGov(): SfGpsDsUsGovContextValue {
  return useContext(SfGpsDsUsGovContext);
}
