/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { createContext, useContext, useEffect, type ReactNode } from 'react';

export interface OntarioContextValue {
  /** Active language code: 'en' | 'fr'. Defaults to 'en'. */
  language: 'en' | 'fr';
  /** Base path for Ontario DS static assets (fonts, icons). */
  assetsBasePath: string;
}

const defaultValue: OntarioContextValue = {
  language: 'en',
  assetsBasePath: '',
};

export const OntarioContext = createContext<OntarioContextValue>(defaultValue);

export interface OntarioProviderProps {
  language?: 'en' | 'fr';
  assetsBasePath?: string;
  children: ReactNode;
}

export function OntarioProvider({
  language = 'en',
  assetsBasePath = '',
  children,
}: OntarioProviderProps) {
  useEffect(() => {
    // setAssetPath is called lazily (inside useEffect, not at module-eval time)
    // so it runs after the LWS proxy membrane has settled.
    if (assetsBasePath) {
      import('@ongov/ontario-design-system-component-library-react')
        .then(({ setAssetPath }) => setAssetPath(assetsBasePath))
        .catch(() => { /* non-fatal in headless/test environments */ });
    }
  }, [assetsBasePath]);

  return (
    <OntarioContext.Provider value={{ language, assetsBasePath }}>
      {children}
    </OntarioContext.Provider>
  );
}

export function useOntario(): OntarioContextValue {
  return useContext(OntarioContext);
}
