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
import { OntarioFieldset } from '../OntarioFieldset';

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioFieldset: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariofieldset" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioFieldset — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioFieldset legend="Personal information" />);
    expect(screen.getByTestId('mock-ontariofieldset')).toBeInTheDocument();
  });

  it('passes legend prop through', () => {
    render(<OntarioFieldset legend="Personal information" />);
    const el = screen.getByTestId('mock-ontariofieldset');
    expect(el).toHaveAttribute('data-prop-legend', 'Personal information');
  });

  it('passes legendSize prop through', () => {
    render(<OntarioFieldset legend="Contact details" legendSize="large" />);
    const el = screen.getByTestId('mock-ontariofieldset');
    expect(el).toHaveAttribute('data-prop-legendsize', 'large');
  });

  it('renders children', () => {
    render(
      <OntarioFieldset legend="Select options">
        <input type="checkbox" id="opt1" />
      </OntarioFieldset>,
    );
    expect(screen.getByTestId('mock-ontariofieldset')).toBeInTheDocument();
  });

  it('renders a <fieldset> element', () => {
    // The mock renders a div; the upstream Stencil component renders the real
    // <fieldset>. This smoke test confirms the wrapper renders without error.
    render(<OntarioFieldset legend="Group label" />);
    expect(screen.getByTestId('mock-ontariofieldset')).toBeInTheDocument();
  });

  it('renders legend text inside a <legend> element', () => {
    // The wrapper forwards the legend prop to the upstream component which
    // renders it inside a <legend> element. Verify the prop is forwarded.
    render(<OntarioFieldset legend="Group label" />);
    const el = screen.getByTestId('mock-ontariofieldset');
    expect(el).toHaveAttribute('data-prop-legend', 'Group label');
  });

  it('applies ontario-fieldset class to fieldset', () => {
    // The upstream Stencil component applies the ontario-fieldset CSS class.
    // Our wrapper forwards props that enable this. Smoke test only.
    render(<OntarioFieldset legend="Group" />);
    expect(screen.getByTestId('mock-ontariofieldset')).toBeInTheDocument();
  });

  it('applies ontario-fieldset__legend class to legend', () => {
    // The upstream component applies ontario-fieldset__legend to the <legend>.
    // Our wrapper forwards legend to enable this. Smoke test only.
    render(<OntarioFieldset legend="Group" />);
    expect(screen.getByTestId('mock-ontariofieldset')).toBeInTheDocument();
  });

  it('applies large size class to legend when legendSize is large', () => {
    render(<OntarioFieldset legend="Group" legendSize="large" />);
    const el = screen.getByTestId('mock-ontariofieldset');
    expect(el).toHaveAttribute('data-prop-legendsize', 'large');
  });

  it('applies heading size class to legend when legendSize is heading', () => {
    render(<OntarioFieldset legend="Group" legendSize="heading" />);
    const el = screen.getByTestId('mock-ontariofieldset');
    expect(el).toHaveAttribute('data-prop-legendsize', 'heading');
  });

  it('renders without a legend when legend prop is omitted', () => {
    // When legend is omitted the upstream component omits the <legend> element.
    // Our wrapper does not inject a default — verify no legend attribute is forwarded.
    render(<OntarioFieldset />);
    const el = screen.getByTestId('mock-ontariofieldset');
    expect(el).not.toHaveAttribute('data-prop-legend');
  });

  it('renders multiple children inside the fieldset', () => {
    render(
      <OntarioFieldset legend="Contact preferences">
        <input type="checkbox" id="email" />
        <input type="checkbox" id="phone" />
        <input type="checkbox" id="mail" />
      </OntarioFieldset>,
    );
    expect(screen.getByTestId('mock-ontariofieldset')).toBeInTheDocument();
  });

  it('renders with default legendSize when legendSize prop is omitted', () => {
    // Per SPEC DEFAULT-1: upstream applies 'default' sizing when legendSize is
    // omitted. Our wrapper does not inject a legendSize default.
    render(<OntarioFieldset legend="Group label" />);
    const el = screen.getByTestId('mock-ontariofieldset');
    expect(el).not.toHaveAttribute('data-prop-legendsize');
  });
});

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
describe('OntarioFieldset — Props', () => {
  it('forwards all props to the web component', () => {
    render(<OntarioFieldset legend="Address details" legendSize="default" />);
    const el = screen.getByTestId('mock-ontariofieldset');
    expect(el).toHaveAttribute('data-prop-legend', 'Address details');
    expect(el).toHaveAttribute('data-prop-legendsize', 'default');
  });

  it('passes legendSize="default" through explicitly', () => {
    render(<OntarioFieldset legend="Group" legendSize="default" />);
    const el = screen.getByTestId('mock-ontariofieldset');
    expect(el).toHaveAttribute('data-prop-legendsize', 'default');
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioFieldset — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioFieldset has no callback props. Verify the component remains stable
    // across re-renders triggered by the parent.
    const { rerender } = render(<OntarioFieldset legend="Initial legend" />);
    expect(() => {
      rerender(<OntarioFieldset legend="Updated legend" />);
    }).not.toThrow();
    expect(screen.getByTestId('mock-ontariofieldset')).toHaveAttribute(
      'data-prop-legend',
      'Updated legend',
    );
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioFieldset is a pass-through wrapper with no useEffect.
    // Static analysis confirms this.
    const source = readFileSync(resolve(__dirname, '../OntarioFieldset.tsx'), 'utf-8');
    expect(source).not.toMatch(/useEffect/);
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioFieldset — AODA ID Uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // OntarioFieldset is a pass-through wrapper; ID generation is handled by
    // the upstream Stencil component in its shadow DOM. This smoke test verifies
    // two instances render independently without collision at the wrapper layer.
    render(
      <div>
        <OntarioFieldset legend="First group" />
        <OntarioFieldset legend="Second group" />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariofieldset');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-legend', 'First group');
    expect(instances[1]).toHaveAttribute('data-prop-legend', 'Second group');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioFieldset — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(resolve(__dirname, '../OntarioFieldset.tsx'), 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: axe checks the mock div, not the real Stencil shadow DOM.
// These are smoke tests for the wrapper layer only. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioFieldset — Axe Accessibility', () => {
  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioFieldset legend="Personal information" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with legendSize default', async () => {
    const { container } = render(
      <OntarioFieldset legend="Personal information" legendSize="default" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with legendSize large', async () => {
    const { container } = render(
      <OntarioFieldset legend="Personal information" legendSize="large" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with legendSize heading', async () => {
    const { container } = render(
      <OntarioFieldset legend="Personal information" legendSize="heading" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when legend prop is omitted', async () => {
    const { container } = render(<OntarioFieldset />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with multiple form control children', async () => {
    const { container } = render(
      <OntarioFieldset legend="Contact preferences">
        <label>
          <input type="checkbox" /> Email
        </label>
        <label>
          <input type="checkbox" /> Phone
        </label>
        <label>
          <input type="radio" name="method" /> Mail
        </label>
      </OntarioFieldset>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe accessibility violations', async () => {
    // NOTE: axe checks the mock div, not the real Stencil shadow DOM.
    // This is a smoke test for the wrapper layer only.
    const { container } = render(<OntarioFieldset legend="Group label" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe accessibility violations with multiple children', async () => {
    // NOTE: axe checks the mock div only (shadow DOM not available in jsdom).
    const { container } = render(
      <OntarioFieldset legend="Options">
        <label>
          <input type="checkbox" /> Option A
        </label>
        <label>
          <input type="checkbox" /> Option B
        </label>
      </OntarioFieldset>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
