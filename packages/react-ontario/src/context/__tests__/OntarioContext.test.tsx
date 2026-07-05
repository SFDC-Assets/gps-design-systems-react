/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen, renderHook } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { OntarioProvider, useOntario } from '../OntarioContext';

// Prevent the dynamic import of @ongov/ontario-design-system-component-library-react
// from throwing in the jsdom / vitest environment.
vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Helper: a simple consumer component that surfaces context values as
// accessible text so tests can assert without reaching into implementation
// details.
// ---------------------------------------------------------------------------
interface ConsumerProps {
  /** When provided the component ignores context and uses this value instead. */
  overrideLanguage?: 'en' | 'fr';
}

function LanguageConsumer({ overrideLanguage }: ConsumerProps) {
  const ctx = useOntario();
  const lang = overrideLanguage ?? ctx.language;
  return <span data-testid="lang">{lang}</span>;
}

function AssetsConsumer() {
  const { assetsBasePath } = useOntario();
  return <span data-testid="assets">{assetsBasePath}</span>;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------
describe('OntarioProvider', () => {
  it('renders its children', () => {
    render(
      <OntarioProvider>
        <p>hello ontario</p>
      </OntarioProvider>,
    );

    expect(screen.getByText('hello ontario')).toBeInTheDocument();
  });

  it('defaults language to "en" when no language prop is provided', () => {
    render(
      <OntarioProvider>
        <LanguageConsumer />
      </OntarioProvider>,
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('en');
  });

  it('passes an explicit language prop to context consumers', () => {
    render(
      <OntarioProvider language="fr">
        <LanguageConsumer />
      </OntarioProvider>,
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('fr');
  });

  it('defaults assetsBasePath to an empty string when not provided', () => {
    render(
      <OntarioProvider>
        <AssetsConsumer />
      </OntarioProvider>,
    );

    expect(screen.getByTestId('assets')).toHaveTextContent('');
  });

  it('passes an explicit assetsBasePath to context consumers', () => {
    render(
      <OntarioProvider assetsBasePath="/static/ontario">
        <AssetsConsumer />
      </OntarioProvider>,
    );

    expect(screen.getByTestId('assets')).toHaveTextContent('/static/ontario');
  });
});

describe('useOntario()', () => {
  it('reads language from the nearest OntarioProvider', () => {
    render(
      <OntarioProvider language="fr">
        <LanguageConsumer />
      </OntarioProvider>,
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('fr');
  });

  it('returns the default context value ("en") when used outside a provider', () => {
    // useOntario falls back to the createContext default, which is 'en'.
    render(<LanguageConsumer />);

    expect(screen.getByTestId('lang')).toHaveTextContent('en');
  });

  it('two sibling consumers wrapped in the same provider both read the same language', () => {
    render(
      <OntarioProvider language="fr">
        <LanguageConsumer />
        <LanguageConsumer />
      </OntarioProvider>,
    );

    const nodes = screen.getAllByTestId('lang');
    expect(nodes).toHaveLength(2);
    nodes.forEach((node) => expect(node).toHaveTextContent('fr'));
  });
});

describe('explicit language override pattern', () => {
  it('a consumer prop overrides the context language value', () => {
    render(
      <OntarioProvider language="fr">
        <LanguageConsumer overrideLanguage="en" />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('lang')).toHaveTextContent('en');
  });

  it('a consumer without an override prop inherits the provider language', () => {
    render(
      <OntarioProvider language="fr">
        <LanguageConsumer />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('lang')).toHaveTextContent('fr');
  });
});

// ---------------------------------------------------------------------------
// renderHook — hook isolation tests (mirrors react-uswds context test style)
// ---------------------------------------------------------------------------
describe('useOntario inside a Provider (renderHook)', () => {
  it('returns the language value passed to the Provider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <OntarioProvider language="fr">{children}</OntarioProvider>
    );
    const { result } = renderHook(() => useOntario(), { wrapper });
    expect(result.current.language).toBe('fr');
  });

  it('returns the assetsBasePath value passed to the Provider', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <OntarioProvider assetsBasePath="/static/ontario">{children}</OntarioProvider>
    );
    const { result } = renderHook(() => useOntario(), { wrapper });
    expect(result.current.assetsBasePath).toBe('/static/ontario');
  });

  it('reflects both language and assetsBasePath when both are provided', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <OntarioProvider language="fr" assetsBasePath="https://cdn.example.com/ontario">
        {children}
      </OntarioProvider>
    );
    const { result } = renderHook(() => useOntario(), { wrapper });
    expect(result.current.language).toBe('fr');
    expect(result.current.assetsBasePath).toBe('https://cdn.example.com/ontario');
  });
});

describe('useOntario outside a Provider (renderHook)', () => {
  it('returns "en" for language (context default)', () => {
    const { result } = renderHook(() => useOntario());
    expect(result.current.language).toBe('en');
  });

  it('returns empty string for assetsBasePath (context default)', () => {
    const { result } = renderHook(() => useOntario());
    expect(result.current.assetsBasePath).toBe('');
  });
});
