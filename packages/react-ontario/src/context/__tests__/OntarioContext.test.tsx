/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce GPS Accelerators.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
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
    // This demonstrates the recommended pattern for components that accept
    // an optional `language` prop: the prop wins over context when provided.
    render(
      <OntarioProvider language="fr">
        {/* overrideLanguage="en" simulates a component prop taking precedence */}
        <LanguageConsumer overrideLanguage="en" />
      </OntarioProvider>,
    );

    // Context says 'fr', but the explicit override wins.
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
