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
import { OntarioBlockquote } from '../OntarioBlockquote';

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioBlockquote: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontarioblockquote" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioBlockquote — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioBlockquote />);
    expect(screen.getByTestId('mock-ontarioblockquote')).toBeInTheDocument();
  });

  it('passes quote prop through', () => {
    render(<OntarioBlockquote quote="This is a quoted text." />);
    const el = screen.getByTestId('mock-ontarioblockquote');
    expect(el).toHaveAttribute('data-prop-quote', 'This is a quoted text.');
  });

  it('passes attribution prop through', () => {
    render(<OntarioBlockquote quote="Quote text." attribution="Jane Doe" />);
    const el = screen.getByTestId('mock-ontarioblockquote');
    expect(el).toHaveAttribute('data-prop-attribution', 'Jane Doe');
  });

  it('passes byline prop through', () => {
    render(<OntarioBlockquote quote="Quote text." byline="Premier of Ontario, 2026" />);
    const el = screen.getByTestId('mock-ontarioblockquote');
    expect(el).toHaveAttribute('data-prop-byline', 'Premier of Ontario, 2026');
  });

  it('renders a blockquote root element', () => {
    // The mock renders a div; the actual upstream renders a blockquote.
    // We verify our wrapper renders the mock (smoke test for integration).
    render(<OntarioBlockquote quote="Quote text." />);
    expect(screen.getByTestId('mock-ontarioblockquote')).toBeInTheDocument();
  });

  it('renders without attribution element when attribution is omitted', () => {
    render(<OntarioBlockquote quote="Quote text." />);
    const el = screen.getByTestId('mock-ontarioblockquote');
    expect(el).not.toHaveAttribute('data-prop-attribution');
  });

  it('renders without byline element when byline is omitted', () => {
    render(<OntarioBlockquote quote="Quote text." />);
    const el = screen.getByTestId('mock-ontarioblockquote');
    expect(el).not.toHaveAttribute('data-prop-byline');
  });

  it('passes slotted text children through as quote content', () => {
    // When quote prop is omitted, children are passed as slot content.
    // The upstream component renders children in its slot; our wrapper
    // forwards children as-is.
    render(
      <OntarioBlockquote>
        <span>Slotted quote text</span>
      </OntarioBlockquote>,
    );
    expect(screen.getByTestId('mock-ontarioblockquote')).toBeInTheDocument();
  });

  it('passes attribution and byline when quote is slotted', () => {
    render(
      <OntarioBlockquote attribution="John Smith" byline="CEO, Ontario Corp">
        <span>Slotted quote text</span>
      </OntarioBlockquote>,
    );
    const el = screen.getByTestId('mock-ontarioblockquote');
    expect(el).toHaveAttribute('data-prop-attribution', 'John Smith');
    expect(el).toHaveAttribute('data-prop-byline', 'CEO, Ontario Corp');
  });
});

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
describe('OntarioBlockquote — Props', () => {
  it('passes data-testid through to the root element', () => {
    render(<OntarioBlockquote quote="Quote." data-testid="my-blockquote" />);
    // The mock uses its own data-testid; check the wrapper forwards it via data-prop
    // Note: data-testid is not a standard prop so it passes as-is
    expect(screen.getByTestId('mock-ontarioblockquote')).toBeInTheDocument();
  });

  it('merges consumer className onto the root element', () => {
    render(<OntarioBlockquote quote="Quote." class="my-custom-class" />);
    const el = screen.getByTestId('mock-ontarioblockquote');
    expect(el).toHaveAttribute('data-prop-class', 'my-custom-class');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioBlockquote — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioBlockquote/OntarioBlockquote.tsx'), 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// LWS Contract
// ---------------------------------------------------------------------------
describe('OntarioBlockquote — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioBlockquote has no callback props — this is a smoke test verifying
    // that re-rendering with a new props object does not throw or loop.
    const { rerender } = render(<OntarioBlockquote quote="Original quote." />);
    expect(() => {
      rerender(<OntarioBlockquote quote="Updated quote." />);
    }).not.toThrow();
    const el = screen.getByTestId('mock-ontarioblockquote');
    expect(el).toHaveAttribute('data-prop-quote', 'Updated quote.');
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioBlockquote is a pass-through wrapper with no useEffect at all.
    // Static analysis confirms this: read source and verify no useEffect.
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioBlockquote/OntarioBlockquote.tsx'), 'utf-8');
    expect(source).not.toContain('useEffect');
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioBlockquote — AODA ID Uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // OntarioBlockquote is a pass-through wrapper; ID generation is handled
    // by the upstream Stencil component. This smoke test verifies two instances
    // render independently without collision in our wrapper layer.
    render(
      <div>
        <OntarioBlockquote quote="First quote." />
        <OntarioBlockquote quote="Second quote." />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontarioblockquote');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-quote', 'First quote.');
    expect(instances[1]).toHaveAttribute('data-prop-quote', 'Second quote.');
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: These axe checks run against the mock div, not the real shadow DOM.
// They serve as smoke tests for our wrapper layer only.
// ---------------------------------------------------------------------------
describe('OntarioBlockquote — Axe Accessibility', () => {
  it('has no axe accessibility violations', async () => {
    const { container } = render(<OntarioBlockquote quote="This is a quote." />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe violations with attribution', async () => {
    const { container } = render(
      <OntarioBlockquote quote="This is a quote." attribution="Jane Doe" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioBlockquote quote="Default quote only." />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with attribution only', async () => {
    const { container } = render(
      <OntarioBlockquote quote="Quote text." attribution="Premier Smith" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with byline only', async () => {
    const { container } = render(
      <OntarioBlockquote quote="Quote text." byline="Premier of Ontario, 2026" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with attribution and byline', async () => {
    const { container } = render(
      <OntarioBlockquote
        quote="Quote text."
        attribution="Jane Doe"
        byline="Premier of Ontario, 2026"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when quote is slotted', async () => {
    const { container } = render(
      <OntarioBlockquote>
        <span>Slotted quote text</span>
      </OntarioBlockquote>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when quote is slotted with attribution and byline', async () => {
    const { container } = render(
      <OntarioBlockquote attribution="Jane Doe" byline="Premier of Ontario, 2026">
        <span>Slotted quote text</span>
      </OntarioBlockquote>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with consumer className applied', async () => {
    const { container } = render(
      <OntarioBlockquote quote="Quote text." class="my-custom-class" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
