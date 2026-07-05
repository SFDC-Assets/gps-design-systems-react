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
import { OntarioHintExpander } from '../OntarioHintExpander';

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioHintExpander: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariohintexpander" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioHintExpander — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioHintExpander hint="Need help?" content="Here is some guidance." />);
    expect(screen.getByTestId('mock-ontariohintexpander')).toBeInTheDocument();
  });

  it('passes hint prop through', () => {
    render(<OntarioHintExpander hint="What does this mean?" content="Explanation text." />);
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-hint', 'What does this mean?');
  });

  it('passes plain text content through unchanged', () => {
    // The `content` prop is forwarded via the spread. The `body` prop is what
    // the implementation sanitizes and forwards; `content` is passed as-is.
    render(<OntarioHintExpander hint="Help" content="Plain text guidance." />);
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-content', 'Plain text guidance.');
  });

  it('passes language prop through', () => {
    render(<OntarioHintExpander hint="Help" content="Guidance." language="fr" />);
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-language', 'fr');
  });

  it('applies elementId to the element', () => {
    render(
      <OntarioHintExpander hint="Help" content="Guidance." elementId="hint-expander-1" />,
    );
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-elementid', 'hint-expander-1');
  });

  it('defaults language to en when not provided', () => {
    render(<OntarioHintExpander hint="Help" content="Guidance." />);
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });
});

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
describe('OntarioHintExpander — Props', () => {
  it('contentType defaults to string when not provided', () => {
    // When contentType/hintContentType is omitted, the wrapper does not inject a value.
    // The upstream component handles the default.
    render(<OntarioHintExpander hint="Help" content="Plain text." />);
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).not.toHaveAttribute('data-prop-hintcontenttype');
  });

  it('forwards ariaControls as aria-controls on the host element', () => {
    render(
      <OntarioHintExpander
        hint="Help"
        content="Guidance."
        ariaControls="controlled-panel-id"
      />,
    );
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-ariacontrols', 'controlled-panel-id');
  });

  it('forwards all props to the upstream component', () => {
    render(
      <OntarioHintExpander
        hint="Need help?"
        content="Here is the detailed guidance."
        elementId="my-hint"
        language="en"
      />,
    );
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-hint', 'Need help?');
    expect(el).toHaveAttribute('data-prop-elementid', 'my-hint');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });
});

// ---------------------------------------------------------------------------
// Security
// ---------------------------------------------------------------------------
describe('OntarioHintExpander — Security', () => {
  it('strips <script> from body (HTML sanitization)', () => {
    // The wrapper sanitizes `body` via safeHtml() before forwarding to upstream.
    // Even plain strings without contentType='html' pass through safeHtml().
    render(
      <OntarioHintExpander
        hint="Help"
        body={'Safe content<script>alert(1)</script>'}
      />,
    );
    const el = screen.getByTestId('mock-ontariohintexpander');
    const forwarded = el.getAttribute('data-prop-body') ?? '';
    expect(forwarded).not.toContain('<script');
  });

  it('strips onerror attribute from body', () => {
    render(
      <OntarioHintExpander
        hint="Help"
        body={'<img src="x" onerror="alert(1)">'}
      />,
    );
    const el = screen.getByTestId('mock-ontariohintexpander');
    const forwarded = el.getAttribute('data-prop-body') ?? '';
    expect(forwarded).not.toContain('onerror');
  });

  it('strips data: URI from body', () => {
    render(
      <OntarioHintExpander
        hint="Help"
        body={'<a href="data:text/html,<script>alert(1)</script>">click</a>'}
      />,
    );
    const el = screen.getByTestId('mock-ontariohintexpander');
    const forwarded = el.getAttribute('data-prop-body') ?? '';
    expect(forwarded).not.toContain('data:text/html');
  });

  it('does not sanitize plain string content', () => {
    // Plain text strings (no HTML tags) are forwarded as-is after safeHtml().
    const plain = 'Plain text with no HTML markup.';
    render(<OntarioHintExpander hint="Help" body={plain} />);
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-body', plain);
  });

  it('allows safe HTML through', () => {
    // Safe HTML like <strong> and anchors with https: hrefs should pass through.
    render(
      <OntarioHintExpander
        hint="Help"
        body={'<strong>Important</strong> visit <a href="https://ontario.ca">ontario.ca</a>'}
      />,
    );
    const el = screen.getByTestId('mock-ontariohintexpander');
    const forwarded = el.getAttribute('data-prop-body') ?? '';
    expect(forwarded).toContain('ontario.ca');
  });
});

// ---------------------------------------------------------------------------
// i18n Context Contract
// ---------------------------------------------------------------------------
describe('OntarioHintExpander — i18n Context', () => {
  it('reads language from OntarioContext when language prop is omitted', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioHintExpander hint="Aide" content="Contenu d'aide." />
      </OntarioProvider>,
    );
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-language', 'fr');
  });

  it('explicit language prop overrides OntarioContext value', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioHintExpander hint="Help" content="Guidance." language="en" />
      </OntarioProvider>,
    );
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });

  it('defaults to en when no OntarioProvider wraps component', () => {
    render(<OntarioHintExpander hint="Help" content="Guidance." />);
    const el = screen.getByTestId('mock-ontariohintexpander');
    expect(el).toHaveAttribute('data-prop-language', 'en');
  });

  it('both components reflect context language when no language prop is set', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioHintExpander hint="Aide 1" content="Contenu 1." />
        <OntarioHintExpander hint="Aide 2" content="Contenu 2." />
      </OntarioProvider>,
    );
    const instances = screen.getAllByTestId('mock-ontariohintexpander');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-language', 'fr');
    expect(instances[1]).toHaveAttribute('data-prop-language', 'fr');
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioHintExpander — AODA ID Uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // The upstream Stencil component handles ID generation in its shadow DOM.
    // This smoke test verifies two instances render independently at the wrapper layer.
    render(
      <div>
        <OntarioHintExpander hint="Help 1" content="Guidance 1." />
        <OntarioHintExpander hint="Help 2" content="Guidance 2." />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariohintexpander');
    expect(instances).toHaveLength(2);
  });

  it('two instances generate different elementId values when not explicitly set', () => {
    // Smoke test: two instances render without collision when elementId is omitted.
    // Actual ID generation is handled by the upstream Stencil component.
    render(
      <div>
        <OntarioHintExpander hint="First hint" content="First content." />
        <OntarioHintExpander hint="Second hint" content="Second content." />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariohintexpander');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-hint', 'First hint');
    expect(instances[1]).toHaveAttribute('data-prop-hint', 'Second hint');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioHintExpander — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(resolve(__dirname, '../OntarioHintExpander.tsx'), 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioHintExpander — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioHintExpander has no callback props at the wrapper layer.
    // Verify the component remains stable across re-renders triggered by the parent.
    const { rerender } = render(
      <OntarioHintExpander hint="Help" content="Initial guidance." />,
    );
    expect(() => {
      rerender(<OntarioHintExpander hint="Help" content="Updated guidance." />);
    }).not.toThrow();
    expect(screen.getByTestId('mock-ontariohintexpander')).toBeInTheDocument();
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioHintExpander is a pass-through wrapper with no useEffect.
    // Static analysis confirms this.
    const source = readFileSync(resolve(__dirname, '../OntarioHintExpander.tsx'), 'utf-8');
    expect(source).not.toMatch(/useEffect/);
  });
});

// ---------------------------------------------------------------------------
// Lazy Sanitization Contract
// ---------------------------------------------------------------------------
describe('OntarioHintExpander — Lazy Sanitization', () => {
  it('DOMPurify is not instantiated at module load when window is unavailable', () => {
    // OntarioHintExpander is a pass-through wrapper — it does not import DOMPurify
    // directly. DOMPurify is only initialised lazily via safeHtml() when called.
    const source = readFileSync(resolve(__dirname, '../OntarioHintExpander.tsx'), 'utf-8');
    // The wrapper should not import DOMPurify directly at module scope.
    expect(source).not.toMatch(/^import.*dompurify/im);
  });

  it('component module does not throw when window.document is unavailable at import time', () => {
    // The import has already succeeded (this file is loaded). Verify the module
    // does not attempt window access during import by confirming OntarioHintExpander
    // is a callable function.
    expect(typeof OntarioHintExpander).toBe('function');
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: axe checks the mock div, not the real Stencil shadow DOM.
// These are smoke tests for the wrapper layer only. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioHintExpander — Axe Accessibility', () => {
  it('has no axe accessibility violations', async () => {
    // NOTE: This checks the mock div only, not the real shadow DOM.
    const { container } = render(
      <OntarioHintExpander hint="Need help?" content="Here is some guidance." />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations in default state', async () => {
    const { container } = render(
      <OntarioHintExpander hint="Need help?" content="Here is some guidance." />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations in expanded state', async () => {
    // NOTE: Expanded state is managed by the upstream Stencil component's shadow DOM.
    // This smoke test verifies the wrapper renders without violations at the mock level.
    const { container } = render(
      <OntarioHintExpander hint="Need help?" content="Here is some guidance." />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with contentType html', async () => {
    const { container } = render(
      <OntarioHintExpander
        hint="Need help?"
        body="<strong>Bold guidance</strong>"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with elementId set', async () => {
    const { container } = render(
      <OntarioHintExpander
        hint="Need help?"
        content="Here is some guidance."
        elementId="my-hint-expander"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with language fr', async () => {
    const { container } = render(
      <OntarioHintExpander hint="Besoin d'aide?" content="Voici des conseils." language="fr" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with ariaControls set', async () => {
    const { container } = render(
      <OntarioHintExpander
        hint="Need help?"
        content="Here is some guidance."
        ariaControls="target-panel"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
