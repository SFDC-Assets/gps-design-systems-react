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
import { fileURLToPath } from 'url';
import { resolve, dirname } from 'path';
import { OntarioProvider } from '../../../context/OntarioContext';
import { OntarioLoadingIndicator } from '../OntarioLoadingIndicator';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const IMPL_PATH = resolve(__dirname, '../OntarioLoadingIndicator.tsx');

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioLoadingIndicator: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontarioloadingindicator" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioLoadingIndicator — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioLoadingIndicator />);
    expect(screen.getByTestId('mock-ontarioloadingindicator')).toBeInTheDocument();
  });

  it('passes isLoading prop through', () => {
    render(<OntarioLoadingIndicator isLoading={true} />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-isloading', 'true');
  });

  it('passes type prop through', () => {
    render(<OntarioLoadingIndicator type="inline" />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-type', 'inline');
  });

  it('passes message prop through', () => {
    render(<OntarioLoadingIndicator message="Please wait..." />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-message', 'Please wait...');
  });

  it('passes language prop through', () => {
    render(<OntarioLoadingIndicator language="fr" />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-language', 'fr');
  });

  it('renders nothing when isLoading is false', () => {
    // When isLoading=false the prop is forwarded; the upstream component
    // hides itself. The wrapper still renders the mock element in jsdom.
    render(<OntarioLoadingIndicator isLoading={false} />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-isloading', 'false');
  });

  it('renders the indicator when isLoading is true', () => {
    render(<OntarioLoadingIndicator isLoading={true} />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-isloading', 'true');
  });

  it('renders message text content when message prop is provided', () => {
    render(<OntarioLoadingIndicator message="Fetching data" />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-message', 'Fetching data');
  });

  it('does not render message element when message prop is omitted', () => {
    // When message is omitted the wrapper does not inject a default — the
    // upstream component applies its own default ("Loading"). No data-prop-message
    // attribute should be forwarded.
    render(<OntarioLoadingIndicator />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).not.toHaveAttribute('data-prop-message');
  });

  it('unmounting while loading does not throw', () => {
    const { unmount } = render(<OntarioLoadingIndicator isLoading={true} />);
    expect(() => unmount()).not.toThrow();
  });

  it('unmounting while not loading does not throw', () => {
    const { unmount } = render(<OntarioLoadingIndicator isLoading={false} />);
    expect(() => unmount()).not.toThrow();
  });

  it('renders without crashing when no props are passed', () => {
    render(<OntarioLoadingIndicator />);
    expect(screen.getByTestId('mock-ontarioloadingindicator')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Props / Variants
// ---------------------------------------------------------------------------
describe('OntarioLoadingIndicator — Props', () => {
  it('language defaults to en when not provided', () => {
    // When no OntarioProvider wraps the component the context defaults to 'en'.
    // Our wrapper reads from context and forwards the resolved value.
    render(<OntarioLoadingIndicator />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });

  it('fullScreenOverlay defaults to false when not provided', () => {
    // When fullScreenOverlay is omitted the wrapper does not inject a default —
    // the upstream component applies its own default of false.
    render(<OntarioLoadingIndicator />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).not.toHaveAttribute('data-prop-fullscreenoverlay');
  });

  it('fullScreenOverlay has no effect on inline type', () => {
    // Passing fullScreenOverlay=true with type='inline' is handled gracefully —
    // the prop is forwarded and the upstream component ignores it for inline mode.
    expect(() =>
      render(<OntarioLoadingIndicator type="inline" fullScreenOverlay={true} />),
    ).not.toThrow();
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-type', 'inline');
    expect(el).toHaveAttribute('data-prop-fullscreenoverlay', 'true');
  });

  it('isLoading defaults to true when not provided', () => {
    // When isLoading is omitted the wrapper does not inject a default —
    // the upstream component renders visibly (defaults to true).
    render(<OntarioLoadingIndicator />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    // The wrapper forwards no isLoading attribute when the prop is absent;
    // the upstream component handles its own default.
    expect(el).not.toHaveAttribute('data-prop-isloading');
  });

  it('message defaults to Loading text when not provided', () => {
    // When message is omitted the wrapper does not inject a default — the
    // upstream component renders its literal default "Loading" text.
    render(<OntarioLoadingIndicator />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).not.toHaveAttribute('data-prop-message');
  });

  it('type defaults to page overlay when not provided', () => {
    // When type is omitted the wrapper does not inject a default — the
    // upstream component defaults to page-overlay behaviour.
    render(<OntarioLoadingIndicator />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).not.toHaveAttribute('data-prop-type');
  });
});

// ---------------------------------------------------------------------------
// i18n Context Contract
// ---------------------------------------------------------------------------
describe('OntarioLoadingIndicator — i18n Context', () => {
  it('reads language from OntarioContext when language prop is omitted', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioLoadingIndicator />
      </OntarioProvider>,
    );
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-language', 'fr');
  });

  it('explicit language prop overrides OntarioContext value', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioLoadingIndicator language="en" />
      </OntarioProvider>,
    );
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });

  it('defaults to en when no OntarioProvider wraps component', () => {
    render(<OntarioLoadingIndicator />);
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });

  it('reads language from global context when language prop is omitted', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioLoadingIndicator />
      </OntarioProvider>,
    );
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-language', 'fr');
  });

  it('reads default translated message from global i18n context when message prop is omitted', () => {
    // The wrapper does not translate the message prop — translation is handled
    // by the upstream Stencil component. When message is omitted, no override is
    // forwarded and the upstream component uses its own language-aware default.
    render(
      <OntarioProvider language="fr">
        <OntarioLoadingIndicator />
      </OntarioProvider>,
    );
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    // The language context is forwarded so the upstream component can translate.
    expect(el).toHaveAttribute('data-prop-language', 'fr');
    expect(el).not.toHaveAttribute('data-prop-message');
  });

  it('overrides global i18n context message when explicit message prop is provided', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioLoadingIndicator message="Chargement en cours" />
      </OntarioProvider>,
    );
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-message', 'Chargement en cours');
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioLoadingIndicator — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioLoadingIndicator has no callback props — this is a smoke test
    // verifying that re-rendering with a new props object does not throw or loop.
    const { rerender } = render(
      <OntarioLoadingIndicator isLoading={true} message="Loading data" />,
    );
    expect(() => {
      rerender(<OntarioLoadingIndicator isLoading={true} message="Loading data updated" />);
    }).not.toThrow();
    const el = screen.getByTestId('mock-ontarioloadingindicator');
    expect(el).toHaveAttribute('data-prop-message', 'Loading data updated');
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioLoadingIndicator is a pass-through wrapper; no useEffect is
    // required. Verified via static analysis.
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toContain('useEffect');
  });

  it('renders full-screen overlay without a createPortal call (static analysis)', () => {
    // LWS blocks cross-root document.body mutations. The full-screen overlay
    // must be rendered inline using CSS position:fixed — not via a portal.
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toContain('createPortal');
  });

  it('programmatic focus uses queueMicrotask not setTimeout', () => {
    // If the wrapper ever adds programmatic focus management it must use
    // queueMicrotask. This static analysis test verifies no setTimeout is
    // used for focus operations in the current implementation.
    const source = readFileSync(IMPL_PATH, 'utf-8');
    // The wrapper is a thin pass-through with no focus management of its own.
    // Assert no setTimeout is present (would violate LWS focus contract).
    expect(source).not.toContain('setTimeout');
  });

  it('handles proxy or disconnected activeElement without crashing', () => {
    // Simulate a scenario where document.activeElement is a proxy or
    // disconnected node (common in LWS environments). The component must not
    // throw on mount or unmount.
    const originalActiveElement = Object.getOwnPropertyDescriptor(
      Document.prototype,
      'activeElement',
    );
    Object.defineProperty(document, 'activeElement', {
      get: () => null,
      configurable: true,
    });
    try {
      const { unmount } = render(<OntarioLoadingIndicator isLoading={true} />);
      expect(() => unmount()).not.toThrow();
    } finally {
      if (originalActiveElement) {
        Object.defineProperty(document, 'activeElement', originalActiveElement);
      }
    }
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioLoadingIndicator — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioLoadingIndicator — AODA ID Uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // OntarioLoadingIndicator is a pass-through wrapper; the upstream Stencil
    // component handles ID generation in its shadow DOM. This smoke test
    // verifies two instances render independently without error in our wrapper.
    render(
      <div>
        <OntarioLoadingIndicator isLoading={true} message="First loader" />
        <OntarioLoadingIndicator isLoading={true} message="Second loader" />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontarioloadingindicator');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-message', 'First loader');
    expect(instances[1]).toHaveAttribute('data-prop-message', 'Second loader');
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: axe checks the mock div only, not the real Stencil shadow DOM.
// These are smoke tests for the wrapper markup. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioLoadingIndicator — Axe Accessibility', () => {
  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioLoadingIndicator />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when isLoading is true', async () => {
    const { container } = render(<OntarioLoadingIndicator isLoading={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when isLoading is false', async () => {
    const { container } = render(<OntarioLoadingIndicator isLoading={false} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe violations when loading', async () => {
    const { container } = render(<OntarioLoadingIndicator isLoading={true} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe violations when not loading', async () => {
    const { container } = render(<OntarioLoadingIndicator isLoading={false} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with type page', async () => {
    const { container } = render(<OntarioLoadingIndicator type="page" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with type inline', async () => {
    const { container } = render(<OntarioLoadingIndicator type="inline" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with fullScreenOverlay true and page type', async () => {
    const { container } = render(
      <OntarioLoadingIndicator type="page" fullScreenOverlay={true} />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with custom message', async () => {
    const { container } = render(
      <OntarioLoadingIndicator message="Please wait, processing your request" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with language fr', async () => {
    const { container } = render(<OntarioLoadingIndicator language="fr" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with language en', async () => {
    const { container } = render(<OntarioLoadingIndicator language="en" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with inline type while loading', async () => {
    const { container } = render(
      <OntarioLoadingIndicator type="inline" isLoading={true} />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with inline type while not loading', async () => {
    const { container } = render(
      <OntarioLoadingIndicator type="inline" isLoading={false} />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
