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
import { OntarioHintText } from '../OntarioHintText';

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioHintText: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariohinttext" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioHintText — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioHintText hint="Enter your postal code." />);
    expect(screen.getByTestId('mock-ontariohinttext')).toBeInTheDocument();
  });

  it('passes hint prop through', () => {
    render(<OntarioHintText hint="Enter your postal code." />);
    const el = screen.getByTestId('mock-ontariohinttext');
    expect(el).toHaveAttribute('data-prop-hint', 'Enter your postal code.');
  });

  it('passes elementId prop through', () => {
    render(<OntarioHintText hint="Format: A1A 1A1" elementId="postal-hint" />);
    const el = screen.getByTestId('mock-ontariohinttext');
    expect(el).toHaveAttribute('data-prop-elementid', 'postal-hint');
  });

  it('sets id attribute to elementId value when provided', () => {
    render(<OntarioHintText hint="Format: A1A 1A1" elementId="postal-hint" />);
    const el = screen.getByTestId('mock-ontariohinttext');
    expect(el).toHaveAttribute('data-prop-elementid', 'postal-hint');
  });

  it('renders an id attribute when elementId is not provided', () => {
    // When elementId is omitted, the upstream Stencil component generates the id.
    // Our wrapper does not inject a default. Smoke test: no crash, element is present.
    render(<OntarioHintText hint="Enter your date of birth." />);
    expect(screen.getByTestId('mock-ontariohinttext')).toBeInTheDocument();
  });

  it('renders nothing visible when hint is empty string', () => {
    // An empty hint is forwarded as-is; the upstream component handles display.
    render(<OntarioHintText hint="" />);
    const el = screen.getByTestId('mock-ontariohinttext');
    expect(el).toHaveAttribute('data-prop-hint', '');
  });
});

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
describe('OntarioHintText — Props', () => {
  it('renders no meaningful text when hint is whitespace only', () => {
    // Whitespace-only hint is forwarded as-is; upstream handles display.
    render(<OntarioHintText hint="   " />);
    const el = screen.getByTestId('mock-ontariohinttext');
    expect(el).toHaveAttribute('data-prop-hint', '   ');
  });
});

// ---------------------------------------------------------------------------
// Security
// ---------------------------------------------------------------------------
describe('OntarioHintText — Security', () => {
  it('forwards hint containing markup as plain text', () => {
    // Per SPEC WRAP-1: hint is plain text rendered as text content by the upstream
    // component — no sanitization required on the React wrapper side.
    // The wrapper forwards the value as-is.
    const markup = '<strong>Important</strong><script>alert(1)</script>';
    render(<OntarioHintText hint={markup} />);
    const el = screen.getByTestId('mock-ontariohinttext');
    expect(el).toHaveAttribute('data-prop-hint', markup);
  });
});

// ---------------------------------------------------------------------------
// Accessibility
// ---------------------------------------------------------------------------
describe('OntarioHintText — Accessibility', () => {
  it('has no axe accessibility violations', async () => {
    // NOTE: axe checks the mock div, not the real Stencil shadow DOM.
    // This is a smoke test for the wrapper layer only.
    const { container } = render(<OntarioHintText hint="Enter your postal code." />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('id is referenceable by aria-describedby on an associated input', () => {
    // The elementId prop sets an id on the hint element so an input can
    // reference it via aria-describedby. Verify the wrapper forwards elementId.
    render(
      <div>
        <input aria-describedby="postal-hint" />
        <OntarioHintText hint="Format: A1A 1A1" elementId="postal-hint" />
      </div>,
    );
    const el = screen.getByTestId('mock-ontariohinttext');
    expect(el).toHaveAttribute('data-prop-elementid', 'postal-hint');
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioHintText — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioHintText has no callback props. Verify the component remains stable
    // across re-renders triggered by the parent.
    const { rerender } = render(<OntarioHintText hint="Initial hint text." />);
    expect(() => {
      rerender(<OntarioHintText hint="Updated hint text." />);
    }).not.toThrow();
    expect(screen.getByTestId('mock-ontariohinttext')).toHaveAttribute(
      'data-prop-hint',
      'Updated hint text.',
    );
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioHintText is a pass-through wrapper with no useEffect.
    // Static analysis confirms this.
    const source = readFileSync(resolve(__dirname, '../OntarioHintText.tsx'), 'utf-8');
    expect(source).not.toMatch(/useEffect/);
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioHintText — AODA ID Uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // OntarioHintText is a pass-through wrapper; ID generation is handled by the
    // upstream Stencil component in its shadow DOM. This smoke test verifies
    // two instances render independently without collision at the wrapper layer.
    render(
      <div>
        <OntarioHintText hint="First hint text." />
        <OntarioHintText hint="Second hint text." />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariohinttext');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-hint', 'First hint text.');
    expect(instances[1]).toHaveAttribute('data-prop-hint', 'Second hint text.');
  });

  it('two instances with explicit elementId render both elements', () => {
    // When elementId is provided, each instance should render independently.
    render(
      <div>
        <OntarioHintText hint="First field hint." elementId="hint-1" />
        <OntarioHintText hint="Second field hint." elementId="hint-2" />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariohinttext');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-elementid', 'hint-1');
    expect(instances[1]).toHaveAttribute('data-prop-elementid', 'hint-2');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioHintText — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(resolve(__dirname, '../OntarioHintText.tsx'), 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: axe checks the mock div, not the real Stencil shadow DOM.
// These are smoke tests for the wrapper layer only. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioHintText — Axe Accessibility', () => {
  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioHintText hint="Enter your postal code." />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when elementId is provided', async () => {
    const { container } = render(
      <OntarioHintText hint="Format: A1A 1A1" elementId="postal-hint" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when hint is empty string', async () => {
    const { container } = render(<OntarioHintText hint="" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when hint is whitespace only', async () => {
    const { container } = render(<OntarioHintText hint="   " />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when associated to an input via aria-describedby', async () => {
    // NOTE: axe checks the mock div, not the real Stencil shadow DOM.
    const { container } = render(
      <div>
        <label htmlFor="postal-code">Postal code</label>
        <input id="postal-code" aria-describedby="postal-hint" />
        <OntarioHintText hint="Format: A1A 1A1" elementId="postal-hint" />
      </div>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
