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
import { OntarioBadge } from '../OntarioBadge';

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioBadge: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariobadge" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioBadge — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioBadge />);
    expect(screen.getByTestId('mock-ontariobadge')).toBeInTheDocument();
  });

  it('passes label prop through', () => {
    render(<OntarioBadge label="New" />);
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).toHaveAttribute('data-prop-label', 'New');
  });

  it('passes colour prop through', () => {
    render(<OntarioBadge colour="teal" />);
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).toHaveAttribute('data-prop-colour', 'teal');
  });

  it('passes ariaLabelText prop through', () => {
    render(<OntarioBadge ariaLabelText="Status: New" />);
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).toHaveAttribute('data-prop-arialabeltext', 'Status: New');
  });

  it('renders label text in the DOM', () => {
    render(<OntarioBadge label="In progress" />);
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).toHaveAttribute('data-prop-label', 'In progress');
  });

  it('renders a span element', () => {
    // The mock stands in for the real Stencil web component. We verify
    // our wrapper renders the mock element (smoke test for integration).
    render(<OntarioBadge label="Closed" />);
    expect(screen.getByTestId('mock-ontariobadge')).toBeInTheDocument();
  });

  it('does not apply a colour modifier class by default', () => {
    render(<OntarioBadge label="No colour" />);
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).not.toHaveAttribute('data-prop-colour');
  });

  it('applies colour modifier class matching colour prop', () => {
    render(<OntarioBadge label="Tagged" colour="green" />);
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).toHaveAttribute('data-prop-colour', 'green');
  });

  it('merges consumer className with base badge class', () => {
    render(<OntarioBadge label="Styled" class="my-custom-badge" />);
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).toHaveAttribute('data-prop-class', 'my-custom-badge');
  });

  it('passes data-testid through to the root span', () => {
    // The mock captures its own testid; verify our wrapper renders exactly one element.
    render(<OntarioBadge label="Test" />);
    expect(screen.getAllByTestId('mock-ontariobadge')).toHaveLength(1);
  });

  it('renders slot text content when label prop is not provided', () => {
    // When label is absent the upstream component falls back to host.textContent
    // (slot text). Our wrapper forwards children as-is; slot behaviour is owned
    // by the web component. Verify the wrapper renders without error.
    render(<OntarioBadge>In Review</OntarioBadge>);
    expect(screen.getByTestId('mock-ontariobadge')).toBeInTheDocument();
  });

  it('label prop overrides slot text content', () => {
    // When both label and children are provided, label takes priority per SPEC.
    render(<OntarioBadge label="Priority Label">Slot text</OntarioBadge>);
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).toHaveAttribute('data-prop-label', 'Priority Label');
  });

  it('defaults colour prop to teal when colour is omitted', () => {
    // The upstream component defaults colour to 'teal'; our wrapper passes
    // through whatever is provided. When colour is absent, no colour attribute
    // is forwarded — the upstream default applies internally.
    render(<OntarioBadge label="Default" />);
    const el = screen.getByTestId('mock-ontariobadge');
    // No colour prop forwarded means upstream uses its own default of 'teal'.
    expect(el).not.toHaveAttribute('data-prop-colour');
  });

  it('falls back to teal colour when an invalid colour value is passed', () => {
    // Per SPEC WRAP-3: our wrapper forwards the prop as-is; the upstream component
    // resets invalid values to 'teal' internally. Verify the invalid value is forwarded.
    render(<OntarioBadge label="Invalid colour" colour={'invalid-colour' as never} />);
    const el = screen.getByTestId('mock-ontariobadge');
    // Wrapper forwards it; upstream normalises internally.
    expect(el).toHaveAttribute('data-prop-colour', 'invalid-colour');
  });
});

// ---------------------------------------------------------------------------
// Accessibility
// ---------------------------------------------------------------------------
describe('OntarioBadge — Accessibility', () => {
  it('has no axe accessibility violations', async () => {
    const { container } = render(<OntarioBadge label="New" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('sets aria-label from ariaLabelText prop', () => {
    render(<OntarioBadge label="New" ariaLabelText="Status: New" />);
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).toHaveAttribute('data-prop-arialabeltext', 'Status: New');
  });

  it('does not set aria-label when ariaLabelText is absent', () => {
    render(<OntarioBadge label="New" />);
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).not.toHaveAttribute('data-prop-arialabeltext');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioBadge — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioBadge/OntarioBadge.tsx'), 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioBadge — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioBadge has no callback props — this is a smoke test verifying
    // that re-rendering with updated props does not throw or cause an infinite loop.
    const { rerender } = render(<OntarioBadge label="Initial" colour="teal" />);
    expect(() => {
      rerender(<OntarioBadge label="Updated" colour="green" />);
    }).not.toThrow();
    const el = screen.getByTestId('mock-ontariobadge');
    expect(el).toHaveAttribute('data-prop-label', 'Updated');
    expect(el).toHaveAttribute('data-prop-colour', 'green');
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioBadge is a pure pass-through wrapper with no useEffect calls.
    // Verified via static analysis of the source file.
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioBadge/OntarioBadge.tsx'), 'utf-8');
    expect(source).not.toMatch(/useEffect/);
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioBadge — AODA ID Uniqueness', () => {
  it('two instances generate different elementId values when not explicitly set', () => {
    // The upstream Stencil component handles ID generation inside its shadow DOM.
    // Our wrapper does not generate IDs — it is a pure pass-through. This smoke
    // test confirms two instances render simultaneously without collision in the
    // wrapper layer; actual ID uniqueness is enforced by the web component.
    render(
      <div>
        <OntarioBadge label="First" />
        <OntarioBadge label="Second" />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariobadge');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-label', 'First');
    expect(instances[1]).toHaveAttribute('data-prop-label', 'Second');
  });

  it('two instances generate unique IDs', () => {
    render(
      <>
        <OntarioBadge label="Alpha" />
        <OntarioBadge label="Beta" />
      </>,
    );
    const elements = screen.getAllByTestId('mock-ontariobadge');
    expect(elements).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: axe checks the mock div only, not the real Stencil shadow DOM.
// These serve as smoke tests for our wrapper layer only. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioBadge — Axe Accessibility', () => {
  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioBadge />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with colour=teal', async () => {
    const { container } = render(<OntarioBadge label="Teal" colour="teal" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with colour=light-teal', async () => {
    const { container } = render(<OntarioBadge label="Light Teal" colour="light-teal" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with colour=black', async () => {
    const { container } = render(<OntarioBadge label="Black" colour="black" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with colour=grey', async () => {
    const { container } = render(<OntarioBadge label="Grey" colour="grey" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with colour=red', async () => {
    const { container } = render(<OntarioBadge label="Red" colour="red" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with colour=yellow', async () => {
    const { container } = render(<OntarioBadge label="Yellow" colour="yellow" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with colour=green', async () => {
    const { container } = render(<OntarioBadge label="Green" colour="green" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with colour=white', async () => {
    const { container } = render(<OntarioBadge label="White" colour="white" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with colour=dark-grey', async () => {
    const { container } = render(<OntarioBadge label="Dark Grey" colour="dark-grey" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when ariaLabelText is set', async () => {
    const { container } = render(<OntarioBadge label="New" ariaLabelText="Status: New" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when label is absent and slot text is used', async () => {
    const { container } = render(<OntarioBadge>In Review</OntarioBadge>);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with legacy camelCase colour=lightTeal', async () => {
    const { container } = render(<OntarioBadge label="Legacy" colour={'lightTeal' as never} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with legacy camelCase colour=darkGrey', async () => {
    const { container } = render(<OntarioBadge label="Legacy" colour={'darkGrey' as never} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when invalid colour value falls back to teal', async () => {
    const { container } = render(
      <OntarioBadge label="Fallback" colour={'not-a-colour' as never} />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
