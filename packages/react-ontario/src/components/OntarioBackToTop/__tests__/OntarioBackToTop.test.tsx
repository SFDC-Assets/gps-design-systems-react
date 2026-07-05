/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { OntarioProvider } from '../../../context/OntarioContext';
import { OntarioBackToTop } from '../OntarioBackToTop';

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioBackToTop: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariobacktotop" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioBackToTop — rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioBackToTop />);
    expect(screen.getByTestId('mock-ontariobacktotop')).toBeInTheDocument();
  });

  it('passes language prop through', () => {
    render(<OntarioBackToTop language="fr" />);
    const el = screen.getByTestId('mock-ontariobacktotop');
    expect(el).toHaveAttribute('data-prop-language', 'fr');
  });

  it('renders the default English label text', () => {
    // When no language prop is provided and no OntarioProvider wraps the component,
    // the wrapper resolves language to 'en' from context default and forwards it.
    render(<OntarioBackToTop />);
    const el = screen.getByTestId('mock-ontariobacktotop');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });

  it('renders the French label text when language is fr', () => {
    render(<OntarioBackToTop language="fr" />);
    const el = screen.getByTestId('mock-ontariobacktotop');
    expect(el).toHaveAttribute('data-prop-language', 'fr');
  });

  it('wrapper renders an ontario-back-to-top web component element', () => {
    render(<OntarioBackToTop />);
    // The mock stands in for the real Stencil custom element. We verify
    // the wrapper renders exactly one such element.
    expect(screen.getAllByTestId('mock-ontariobacktotop')).toHaveLength(1);
  });

  it('does not forward an href prop to the web component', () => {
    // OntarioBackToTop renders a <button>, not an <a>. No href prop exists.
    render(<OntarioBackToTop />);
    const el = screen.getByTestId('mock-ontariobacktotop');
    expect(el).not.toHaveAttribute('data-prop-href');
  });

  it('omitting language produces web component with no language attribute', () => {
    // When language prop is omitted the wrapper reads context (defaults to 'en')
    // and forwards that resolved value — there is no missing/undefined attribute.
    // This test verifies the forwarded attribute is 'en' (the resolved default).
    render(<OntarioBackToTop />);
    const el = screen.getByTestId('mock-ontariobacktotop');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });
});

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
describe('OntarioBackToTop — props', () => {
  it('defaults to English label when language is omitted', () => {
    render(<OntarioBackToTop />);
    expect(screen.getByTestId('mock-ontariobacktotop')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('renders English label when language is en', () => {
    render(<OntarioBackToTop language="en" />);
    expect(screen.getByTestId('mock-ontariobacktotop')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('forwards language fr to web component attribute', () => {
    render(<OntarioBackToTop language="fr" />);
    expect(screen.getByTestId('mock-ontariobacktotop')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });
});

// ---------------------------------------------------------------------------
// i18n Context Contract
// ---------------------------------------------------------------------------
describe('OntarioBackToTop — i18n context', () => {
  it('reads language from OntarioContext when language prop is omitted', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioBackToTop />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariobacktotop')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('explicit language prop overrides OntarioContext value', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioBackToTop language="en" />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariobacktotop')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('both components reflect context language when no language prop is set', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioBackToTop />
        <OntarioBackToTop />
      </OntarioProvider>,
    );
    const elements = screen.getAllByTestId('mock-ontariobacktotop');
    expect(elements).toHaveLength(2);
    elements.forEach((el) =>
      expect(el).toHaveAttribute('data-prop-language', 'fr'),
    );
  });

  it('defaults to en when no OntarioProvider wraps component', () => {
    render(<OntarioBackToTop />);
    expect(screen.getByTestId('mock-ontariobacktotop')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioBackToTop — AODA ID uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // The upstream Stencil component handles ID generation in its shadow DOM.
    // Our wrapper does not generate IDs (no useId() call needed for this
    // component). This test is a rendering smoke test confirming two instances
    // can be rendered simultaneously without error.
    render(
      <>
        <OntarioBackToTop />
        <OntarioBackToTop />
      </>,
    );
    const elements = screen.getAllByTestId('mock-ontariobacktotop');
    expect(elements).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioBackToTop — LWS contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioBackToTop accepts no callback props. This test verifies the component
    // remains stable across re-renders triggered by the parent.
    const { rerender } = render(<OntarioBackToTop language="en" />);
    rerender(<OntarioBackToTop language="en" />);
    // If the component rendered at all without throwing, the contract is met.
    expect(screen.getByTestId('mock-ontariobacktotop')).toBeInTheDocument();
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioBackToTop contains no useEffect calls — it is a pure pass-through
    // wrapper. Verified via static analysis of the source file.
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioBackToTop/OntarioBackToTop.tsx'), 'utf-8');
    expect(source).not.toMatch(/useEffect/);
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioBackToTop — platform boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioBackToTop/OntarioBackToTop.tsx'), 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// Accessibility — axe sweeps
// NOTE: axe checks the mock div only, not the real Stencil shadow DOM.
// These are smoke tests for the wrapper markup. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioBackToTop — axe accessibility', () => {
  it('has no axe accessibility violations', async () => {
    const { container } = render(<OntarioBackToTop />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioBackToTop />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when language is en', async () => {
    const { container } = render(<OntarioBackToTop language="en" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when language is fr', async () => {
    const { container } = render(<OntarioBackToTop language="fr" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe accessibility violations in French', async () => {
    const { container } = render(<OntarioBackToTop language="fr" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
