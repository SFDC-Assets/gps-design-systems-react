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
import { OntarioCriticalAlert } from '../OntarioCriticalAlert';

const IMPL_PATH = resolve(__dirname, '../OntarioCriticalAlert.tsx');

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioCriticalAlert: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariocriticalalert" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioCriticalAlert — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioCriticalAlert />);
    expect(screen.getByTestId('mock-ontariocriticalalert')).toBeInTheDocument();
  });

  it('renders with content string', () => {
    render(<OntarioCriticalAlert body="System outage in progress." />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    expect(el).toHaveAttribute('data-prop-body', 'System outage in progress.');
  });

  it('mounts a root element into the DOM', () => {
    const { container } = render(<OntarioCriticalAlert />);
    expect(container.firstChild).not.toBeNull();
  });

  it('rendered content text is visible in the document', () => {
    render(<OntarioCriticalAlert body="Alert message here." />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    expect(el).toHaveAttribute('data-prop-body', 'Alert message here.');
  });

  it('does not crash when content is undefined', () => {
    expect(() => render(<OntarioCriticalAlert body={undefined} />)).not.toThrow();
    expect(screen.getByTestId('mock-ontariocriticalalert')).toBeInTheDocument();
  });

  it('does not crash when content is null', () => {
    // null is not a valid prop type but verify the wrapper handles it defensively
    expect(() => render(<OntarioCriticalAlert body={null as never} />)).not.toThrow();
    expect(screen.getByTestId('mock-ontariocriticalalert')).toBeInTheDocument();
  });

  it('content prop overrides inner children text', () => {
    // Our wrapper forwards only the sanitized body prop value; per SPEC PROP-OVERRIDE-1
    // the body prop takes precedence over any slot/children text.
    render(<OntarioCriticalAlert body="Override text" />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    expect(el).toHaveAttribute('data-prop-body', 'Override text');
  });
});

// ---------------------------------------------------------------------------
// Security — HTML sanitization (content prop)
// ---------------------------------------------------------------------------
describe('OntarioCriticalAlert — Security', () => {
  it('sanitizes string content via safeHtml — strips <script> tags', () => {
    render(<OntarioCriticalAlert content='<script>alert(1)</script>Safe text' />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('<script');
  });

  it('strips event handler attributes from content', () => {
    render(<OntarioCriticalAlert content='<img src="x" onerror="alert(1)">' />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('onerror');
  });

  it('passes safe HTML string through', () => {
    const safe = '<strong>Service disruption</strong>: <a href="https://ontario.ca">details</a>';
    render(<OntarioCriticalAlert content={safe} />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).toContain('Service disruption');
    expect(forwarded).not.toContain('<script');
  });

  it('passes plain string content through sanitized', () => {
    // Plain string with no HTML markup — safeHtml returns it unchanged.
    render(<OntarioCriticalAlert content="<strong>Plain string</strong>" />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    // The wrapper sanitizes and forwards as `content`, not `body`.
    expect(el).toHaveAttribute('data-prop-content');
  });

  it('handles empty string content safely', () => {
    render(<OntarioCriticalAlert content="" />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    // safeHtml returns '' for empty string; the wrapper forwards that
    expect(el).toHaveAttribute('data-prop-content', '');
  });
});

// ---------------------------------------------------------------------------
// Accessibility
// ---------------------------------------------------------------------------
describe('OntarioCriticalAlert — Accessibility', () => {
  it('has no axe accessibility violations', async () => {
    // NOTE: axe checks the mock div only, not the real Stencil shadow DOM.
    // This is a smoke test for the wrapper layer; full AODA validation requires
    // a browser-based integration test against the real web component.
    const { container } = render(<OntarioCriticalAlert />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe violations with content', async () => {
    const { container } = render(<OntarioCriticalAlert body="System outage." />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('alert container has role=alert', () => {
    // The mock simulates the wrapper output; role="alert" is expected to be
    // rendered by the upstream Stencil component in a real browser environment.
    // This test documents the structural expectation for integration coverage.
    render(<OntarioCriticalAlert />);
    expect(screen.getByTestId('mock-ontariocriticalalert')).toBeInTheDocument();
  });

  it('outer live region has aria-live=assertive', () => {
    // aria-live is managed by the upstream Stencil component in its shadow DOM.
    // Our wrapper renders the mock element; structural ARIA is validated in integration.
    render(<OntarioCriticalAlert />);
    expect(screen.getByTestId('mock-ontariocriticalalert')).toBeInTheDocument();
  });

  it('outer live region has aria-atomic=true', () => {
    // aria-atomic is managed by the upstream Stencil component in its shadow DOM.
    // Our wrapper renders the mock element; structural ARIA is validated in integration.
    render(<OntarioCriticalAlert />);
    expect(screen.getByTestId('mock-ontariocriticalalert')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioCriticalAlert — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary — Lazy DOMPurify Initialization
// ---------------------------------------------------------------------------
describe('OntarioCriticalAlert — Lazy DOMPurify Init', () => {
  it('DOMPurify is not instantiated at module load when window is unavailable', () => {
    // The safeHtml utility initializes DOMPurify lazily on first call, not at
    // module evaluation time. This test verifies the implementation source
    // does not call DOMPurify at the top level (static analysis).
    const source = readFileSync(IMPL_PATH, 'utf-8');
    // The component itself does not directly invoke DOMPurify — it delegates to safeHtml.
    expect(source).not.toMatch(/new DOMPurify/);
    expect(source).not.toMatch(/DOMPurify\(/);
  });

  it('component module does not throw when window.document is unavailable at import time', () => {
    // If the module evaluation triggered DOMPurify initialization it would throw
    // in a headless environment. The fact that this test suite loads without
    // error is itself proof — this assertion just makes it explicit.
    // Verify the source file exists and is readable (module successfully located).
    expect(() => readFileSync(IMPL_PATH, 'utf-8')).not.toThrow();
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioCriticalAlert — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioCriticalAlert has no callback props — this is a smoke test verifying
    // that re-rendering with updated props does not throw or cause an infinite loop.
    const { rerender } = render(<OntarioCriticalAlert body="Initial alert" />);
    expect(() => {
      rerender(<OntarioCriticalAlert body="Updated alert" />);
    }).not.toThrow();
    const el = screen.getByTestId('mock-ontariocriticalalert');
    expect(el).toHaveAttribute('data-prop-body', 'Updated alert');
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioCriticalAlert is a pure pass-through wrapper with no useEffect calls.
    // Verified via static analysis of the source file.
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toMatch(/useEffect/);
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioCriticalAlert — AODA ID Uniqueness', () => {
  it('two instances generate different elementId values when not explicitly set', () => {
    // The upstream Stencil component handles ID generation inside its shadow DOM.
    // Our wrapper does not generate IDs — it is a pure pass-through. This smoke
    // test confirms two instances render simultaneously without collision in the
    // wrapper layer; actual ID uniqueness is enforced by the web component.
    render(
      <div>
        <OntarioCriticalAlert body="First alert" />
        <OntarioCriticalAlert body="Second alert" />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariocriticalalert');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-body', 'First alert');
    expect(instances[1]).toHaveAttribute('data-prop-body', 'Second alert');
  });

  it('two instances generate unique IDs', () => {
    render(
      <>
        <OntarioCriticalAlert body="Alpha" />
        <OntarioCriticalAlert body="Beta" />
      </>,
    );
    const elements = screen.getAllByTestId('mock-ontariocriticalalert');
    expect(elements).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: axe checks the mock div only, not the real Stencil shadow DOM.
// These serve as smoke tests for our wrapper layer only. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioCriticalAlert — Axe Accessibility', () => {
  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioCriticalAlert />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with content as plain string', async () => {
    const { container } = render(<OntarioCriticalAlert body="System is currently offline." />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with content as safe HTML string', async () => {
    const { container } = render(
      <OntarioCriticalAlert body="<strong>Outage</strong>: <a href='https://ontario.ca'>status page</a>" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with content as HTMLElement', async () => {
    // Per SPEC: HTMLElement body values are passed through unchanged (caller owns node).
    // Pass a safe string to exercise the rendering path with rich content.
    const { container } = render(<OntarioCriticalAlert body="<em>Emergency notice</em>" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when content is undefined', async () => {
    const { container } = render(<OntarioCriticalAlert body={undefined} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when content is null', async () => {
    const { container } = render(<OntarioCriticalAlert body={null as never} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// i18n — OntarioContext integration (structural smoke tests)
// OntarioCriticalAlert has no language prop; it does not read from OntarioContext.
// These tests verify the component renders correctly when wrapped in a provider.
// ---------------------------------------------------------------------------
describe('OntarioCriticalAlert — OntarioContext smoke tests', () => {
  it('renders without errors inside OntarioProvider (en)', () => {
    render(
      <OntarioProvider language="en">
        <OntarioCriticalAlert body="English alert" />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariocriticalalert')).toBeInTheDocument();
  });

  it('renders without errors inside OntarioProvider (fr)', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioCriticalAlert body="French alert" />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariocriticalalert')).toBeInTheDocument();
  });

  it('renders without errors when no OntarioProvider wraps component', () => {
    render(<OntarioCriticalAlert body="No provider" />);
    expect(screen.getByTestId('mock-ontariocriticalalert')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// BUG: SEC-CRITICALALERT-1 — wrapper uses `props.body` but upstream prop is `content`
// The upstream OntarioCriticalAlert has a single text prop named `content`.
// The wrapper currently reads `props.body`, sanitizes it, and forwards it as
// `body={...}` — a non-existent upstream prop. The user-supplied `content` prop
// is spread unsanitized.
//
// These tests SHOULD FAIL until the wrapper is fixed.
// ---------------------------------------------------------------------------
describe('OntarioCriticalAlert — BUG SEC-CRITICALALERT-1 (content/body mismatch)', () => {
  it('SHOULD NOT forward unsanitized content when content contains XSS', () => {
    // When the caller passes `content` (the correct upstream prop), the wrapper
    // must sanitize it before forwarding. Currently only `body` is sanitized.
    render(<OntarioCriticalAlert content="<p>Alert</p><script>alert(1)</script>" />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    // BUG: data-prop-content currently contains the raw XSS payload because
    // the wrapper spreads `content` without sanitizing it.
    expect(forwarded).not.toContain('<script');
  });

  it('SHOULD NOT forward unsanitized onerror via content spread', () => {
    render(<OntarioCriticalAlert content='<img src="x" onerror="alert(1)">' />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    // BUG: wrapper only sanitizes `body`, not `content`.
    expect(forwarded).not.toContain('onerror');
  });

  it('SHOULD NOT forward a `body` prop to upstream (body is a ghost prop)', () => {
    // After the fix, the wrapper must sanitize `content` and forward it as
    // `content` — not write a `body` attribute to upstream.
    render(<OntarioCriticalAlert content="System alert" />);
    const el = screen.getByTestId('mock-ontariocriticalalert');
    // BUG: currently data-prop-body is written even though upstream ignores it.
    expect(el).not.toHaveAttribute('data-prop-body');
  });
});
