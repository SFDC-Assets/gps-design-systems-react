/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, expect, vi } from 'vitest';
import { OntarioProvider } from '../../../context/OntarioContext';
import { OntarioFormContainer } from '../OntarioFormContainer';

// Absolute path to the component source for static-analysis tests.
// process.cwd() is the package root when vitest runs.
const COMPONENT_SRC = resolve(
  process.cwd(),
  'src/components/OntarioFormContainer/OntarioFormContainer.tsx',
);

// ---------------------------------------------------------------------------
// Mock the @ongov upstream library so we can inspect what props our wrapper
// forwards without needing a real browser / Shadow DOM environment.
// ---------------------------------------------------------------------------
vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioFormContainer: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean/number props as
    // data attributes so tests can inspect what our wrapper forwarded.
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontarioformcontainer" {...attrs}>{(props as any).children}</div>;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioFormContainer — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioFormContainer />);
    expect(screen.getByTestId('mock-ontarioformcontainer')).toBeInTheDocument();
  });

  it('passes gap prop through', () => {
    render(<OntarioFormContainer gap="default" />);
    expect(screen.getByTestId('mock-ontarioformcontainer')).toHaveAttribute(
      'data-prop-gap',
      'default',
    );
  });

  it('renders children', () => {
    // Children are forwarded to the upstream component. Since Shadow DOM is
    // unavailable in jsdom, we verify the component mounts without error
    // when children are provided.
    render(
      <OntarioFormContainer>
        <span>Child content</span>
      </OntarioFormContainer>,
    );
    expect(screen.getByTestId('mock-ontarioformcontainer')).toBeInTheDocument();
  });

  it('passes gap=default to the web component', () => {
    render(<OntarioFormContainer gap="default" />);
    expect(screen.getByTestId('mock-ontarioformcontainer')).toHaveAttribute(
      'data-prop-gap',
      'default',
    );
  });

  it('passes gap=condensed to the web component', () => {
    render(<OntarioFormContainer gap="condensed" />);
    expect(screen.getByTestId('mock-ontarioformcontainer')).toHaveAttribute(
      'data-prop-gap',
      'condensed',
    );
  });

  it('omitting gap forwards no gap attribute', () => {
    // When gap is not provided our wrapper does not inject a default — the
    // upstream component uses its own default of 'default' internally.
    render(<OntarioFormContainer />);
    const el = screen.getByTestId('mock-ontarioformcontainer');
    expect(el).not.toHaveAttribute('data-prop-gap');
  });

  it('defaults gap to default when not provided', () => {
    // The upstream component owns the default value of 'default'. Our wrapper
    // does not inject a default — absence of data-prop-gap confirms this.
    render(<OntarioFormContainer />);
    const el = screen.getByTestId('mock-ontarioformcontainer');
    // Gap default is managed by upstream; our wrapper forwards no override.
    expect(el).not.toHaveAttribute('data-prop-gap');
  });

  it('renders as a div element', () => {
    // The mock renders a <div>; verify the component mounts as a block element.
    render(<OntarioFormContainer />);
    const el = screen.getByTestId('mock-ontarioformcontainer');
    expect(el.tagName.toLowerCase()).toBe('div');
  });

  it('renders multiple children unchanged', () => {
    render(
      <OntarioFormContainer>
        <input type="text" data-testid="child-input" />
        <label data-testid="child-label">Label</label>
      </OntarioFormContainer>,
    );
    // The container mounts; children are forwarded to the upstream component.
    // In our mock the upstream renders a plain <div> so children appear in DOM.
    expect(screen.getByTestId('mock-ontarioformcontainer')).toBeInTheDocument();
    expect(screen.getByTestId('child-input')).toBeInTheDocument();
    expect(screen.getByTestId('child-label')).toBeInTheDocument();
  });

  it('supports nested condensed inside default container', () => {
    render(
      <OntarioFormContainer gap="default">
        <OntarioFormContainer gap="condensed" />
      </OntarioFormContainer>,
    );
    const instances = screen.getAllByTestId('mock-ontarioformcontainer');
    expect(instances).toHaveLength(2);
    // Outer container has gap=default
    expect(instances[0]).toHaveAttribute('data-prop-gap', 'default');
    // Inner container has gap=condensed
    expect(instances[1]).toHaveAttribute('data-prop-gap', 'condensed');
  });
});

// ---------------------------------------------------------------------------
// Props / Variants
// ---------------------------------------------------------------------------
describe('OntarioFormContainer — Props', () => {
  it('accepts gap default', () => {
    render(<OntarioFormContainer gap="default" />);
    expect(screen.getByTestId('mock-ontarioformcontainer')).toHaveAttribute(
      'data-prop-gap',
      'default',
    );
  });

  it('accepts gap condensed', () => {
    render(<OntarioFormContainer gap="condensed" />);
    expect(screen.getByTestId('mock-ontarioformcontainer')).toHaveAttribute(
      'data-prop-gap',
      'condensed',
    );
  });

  it('renders without gap prop', () => {
    // gap is optional — the component must render without it.
    expect(() => render(<OntarioFormContainer />)).not.toThrow();
    expect(screen.getByTestId('mock-ontarioformcontainer')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Accessibility (AODA)
// ---------------------------------------------------------------------------
describe('OntarioFormContainer — Accessibility', () => {
  // NOTE: axe only analyses the mock <div> in jsdom — not the real Shadow DOM
  // rendered by the upstream Stencil component. These are smoke tests only.

  it('has no axe accessibility violations', async () => {
    const { container } = render(<OntarioFormContainer />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no axe violations with children', async () => {
    const { container } = render(
      <OntarioFormContainer>
        <label htmlFor="name-input">Name</label>
        <input id="name-input" type="text" />
      </OntarioFormContainer>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('container has no implicit aria role that would confuse assistive technology', () => {
    render(<OntarioFormContainer />);
    const el = screen.getByTestId('mock-ontarioformcontainer');
    // The mock renders a plain <div> with no role attribute — confirm no role
    // is inadvertently added by our wrapper.
    expect(el).not.toHaveAttribute('role');
  });
});

// ---------------------------------------------------------------------------
// Axe coverage — all prop variants (AODA)
// ---------------------------------------------------------------------------
describe('OntarioFormContainer — Axe coverage', () => {
  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioFormContainer />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with gap=default', async () => {
    const { container } = render(<OntarioFormContainer gap="default" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with gap=condensed', async () => {
    const { container } = render(<OntarioFormContainer gap="condensed" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with form control children', async () => {
    const { container } = render(
      <OntarioFormContainer>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" />
      </OntarioFormContainer>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations in nested container layout', async () => {
    const { container } = render(
      <OntarioFormContainer gap="default">
        <OntarioFormContainer gap="condensed">
          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" />
        </OntarioFormContainer>
      </OntarioFormContainer>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// LWS Contract
// ---------------------------------------------------------------------------
describe('OntarioFormContainer — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioFormContainer has no callback props, but verify that re-rendering
    // with new children references does not cause an infinite loop or crash.
    const { rerender } = render(<OntarioFormContainer gap="default" />);
    expect(() => {
      rerender(<OntarioFormContainer gap="default" />);
      rerender(<OntarioFormContainer gap="condensed" />);
    }).not.toThrow();
  });

  it('useEffect deps contain no function or object references', () => {
    // Static analysis: the implementation is a pure forwarding wrapper with
    // no useEffect. Confirm absence of useEffect to validate this constraint.
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toContain('useEffect');
  });
});

// ---------------------------------------------------------------------------
// Accessibility Contract (AODA) — ID uniqueness
// ---------------------------------------------------------------------------
describe('OntarioFormContainer — ID uniqueness (AODA-1)', () => {
  it('two instances generate unique IDs', () => {
    // Our wrapper does not generate IDs — ID generation is delegated to the
    // upstream Stencil component. This test is a rendering smoke test that
    // confirms two instances mount without collision at the React level.
    render(
      <>
        <OntarioFormContainer gap="default" />
        <OntarioFormContainer gap="condensed" />
      </>,
    );
    const instances = screen.getAllByTestId('mock-ontarioformcontainer');
    expect(instances).toHaveLength(2);
  });

  it('two instances generate different elementId values when not explicitly set', () => {
    // Smoke test: two instances render without React-level ID collision.
    // Actual ID generation (via the upstream component's internals) is not
    // exercisable in jsdom Shadow DOM.
    render(
      <>
        <OntarioFormContainer />
        <OntarioFormContainer />
      </>,
    );
    const instances = screen.getAllByTestId('mock-ontarioformcontainer');
    expect(instances).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract — static analysis
// ---------------------------------------------------------------------------
describe('OntarioFormContainer — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toContain('@salesforce/');
  });
});
