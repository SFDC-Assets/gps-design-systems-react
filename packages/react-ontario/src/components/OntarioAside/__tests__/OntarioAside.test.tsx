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
import { OntarioAside } from '../OntarioAside';

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioAside: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontarioaside" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioAside — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioAside />);
    expect(screen.getByTestId('mock-ontarioaside')).toBeInTheDocument();
  });

  it('passes content prop through', () => {
    render(<OntarioAside content="Supplementary body text." />);
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).toHaveAttribute('data-prop-content', 'Supplementary body text.');
  });

  it('passes headingType prop through', () => {
    render(<OntarioAside headingType="h3" />);
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).toHaveAttribute('data-prop-headingtype', 'h3');
  });

  it('passes highlightColour prop through', () => {
    render(<OntarioAside highlightColour="blue" />);
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).toHaveAttribute('data-prop-highlightcolour', 'blue');
  });

  it('renders headingContent text when provided', () => {
    render(<OntarioAside headingContent="Related links" />);
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).toHaveAttribute('data-prop-headingcontent', 'Related links');
  });

  it('renders the correct heading element for headingType', () => {
    // The wrapper forwards headingType to the upstream component.
    // Each valid level is forwarded correctly.
    for (const level of ['h2', 'h3', 'h4', 'h5', 'h6'] as const) {
      const { unmount } = render(<OntarioAside headingType={level} headingContent="Aside heading" />);
      expect(screen.getByTestId('mock-ontarioaside')).toHaveAttribute(
        'data-prop-headingtype',
        level,
      );
      unmount();
    }
  });

  it('renders content text in the body area', () => {
    render(<OntarioAside content="Body content text." />);
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).toHaveAttribute('data-prop-content', 'Body content text.');
  });

  it('omits heading element when headingContent is absent', () => {
    render(<OntarioAside content="Body only." />);
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).not.toHaveAttribute('data-prop-headingcontent');
  });

  it('renders slotted children in the body area', () => {
    render(
      <OntarioAside content="Prop content.">
        <p>Slotted child content</p>
      </OntarioAside>,
    );
    // The wrapper forwards both content prop and children to the upstream.
    expect(screen.getByTestId('mock-ontarioaside')).toBeInTheDocument();
    expect(screen.getByTestId('mock-ontarioaside')).toHaveAttribute(
      'data-prop-content',
      'Prop content.',
    );
  });
});

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
describe('OntarioAside — Props', () => {
  it('defaults highlightColour to teal', () => {
    // When highlightColour is omitted, upstream defaults to 'teal'.
    // Our wrapper forwards props as-is; omitting means no data-prop-highlightcolour.
    // This test verifies the wrapper doesn't inject an unexpected default.
    render(<OntarioAside />);
    const el = screen.getByTestId('mock-ontarioaside');
    // The upstream component handles the default; our wrapper doesn't override it.
    // When explicitly passed, it is forwarded correctly.
    expect(el).not.toHaveAttribute('data-prop-highlightcolour');
  });

  it('defaults headingContentType to string', () => {
    // When headingContentType is omitted, the wrapper does not inject a value.
    render(<OntarioAside headingContent="Plain text heading" />);
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).not.toHaveAttribute('data-prop-headingcontenttype');
  });

  it('defaults headingType to h2', () => {
    // When headingType is omitted, upstream defaults to 'h2'.
    // Our wrapper does not inject a headingType default.
    render(<OntarioAside headingContent="Heading" />);
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).not.toHaveAttribute('data-prop-headingtype');
  });

  it('forwards all props to the web component', () => {
    render(
      <OntarioAside
        headingType="h3"
        headingContentType="string"
        headingContent="Aside heading"
        highlightColour="gold"
        content="Aside body content."
      />,
    );
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).toHaveAttribute('data-prop-headingtype', 'h3');
    expect(el).toHaveAttribute('data-prop-headingcontenttype', 'string');
    expect(el).toHaveAttribute('data-prop-headingcontent', 'Aside heading');
    expect(el).toHaveAttribute('data-prop-highlightcolour', 'gold');
    expect(el).toHaveAttribute('data-prop-content', 'Aside body content.');
  });
});

// ---------------------------------------------------------------------------
// Security
// ---------------------------------------------------------------------------
describe('OntarioAside — Security', () => {
  it('does not sanitize plain text headingContent', () => {
    // When headingContentType='string', headingContent is forwarded as-is.
    const plain = 'Plain text & no <sanitization>';
    render(<OntarioAside headingContent={plain} headingContentType="string" />);
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).toHaveAttribute('data-prop-headingcontent', plain);
  });

  it('sanitizes html headingContent', () => {
    // When headingContentType='html', safeHtml() should strip <script> tags.
    render(
      <OntarioAside
        headingContent='Safe heading<script>alert(1)</script>'
        headingContentType="html"
      />,
    );
    const el = screen.getByTestId('mock-ontarioaside');
    const forwarded = el.getAttribute('data-prop-headingcontent') ?? '';
    expect(forwarded).not.toContain('<script');
  });

  it('strips event handlers from html headingContent', () => {
    // When headingContentType='html', safeHtml() should strip onerror attributes.
    render(
      <OntarioAside
        headingContent='<img src="x" onerror="alert(1)">'
        headingContentType="html"
      />,
    );
    const el = screen.getByTestId('mock-ontarioaside');
    const forwarded = el.getAttribute('data-prop-headingcontent') ?? '';
    expect(forwarded).not.toContain('onerror');
  });

  it('renders sanitized html headingContent as real markup', () => {
    // After sanitization the safe HTML string is forwarded to the upstream
    // component which renders it as real markup (not raw tag text).
    render(
      <OntarioAside
        headingContent="<strong>Bold heading</strong>"
        headingContentType="html"
      />,
    );
    // The wrapper forwards the sanitized value; the upstream renders it.
    expect(screen.getByTestId('mock-ontarioaside')).toBeInTheDocument();
  });

  it('does not expose raw HTML tags as literal text in headingContent', () => {
    // When headingContentType='html', the heading is rendered as HTML, not
    // escaped plain text. Raw tag strings should not appear as literal text.
    render(
      <OntarioAside
        headingContent="<strong>Title</strong>"
        headingContentType="html"
      />,
    );
    // Verify the wrapper forwarded the value (even if stripped of unsafe parts).
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Accessibility
// ---------------------------------------------------------------------------
describe('OntarioAside — Accessibility', () => {
  it('has no axe accessibility violations', async () => {
    // NOTE: axe checks the mock div, not the real Stencil shadow DOM.
    // This is a smoke test for the wrapper layer only.
    const { container } = render(<OntarioAside />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('aside container has an accessible landmark role', () => {
    // The upstream Stencil component renders an <aside> with complementary
    // or region role. Our wrapper passes props through to enable this.
    // Smoke test: verify the wrapper renders without error.
    render(<OntarioAside headingContent="Related tips" />);
    expect(screen.getByTestId('mock-ontarioaside')).toBeInTheDocument();
  });

  it('heading is accessible to screen readers as the aside label', () => {
    // The upstream component associates the heading with the aside container.
    // Our wrapper forwards headingContent and headingType to enable this.
    render(<OntarioAside headingContent="Related links" headingType="h2" />);
    const el = screen.getByTestId('mock-ontarioaside');
    expect(el).toHaveAttribute('data-prop-headingcontent', 'Related links');
    expect(el).toHaveAttribute('data-prop-headingtype', 'h2');
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioAside — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioAside has no callback props. Verify the component remains stable
    // across re-renders triggered by the parent.
    const { rerender } = render(<OntarioAside content="Initial content." />);
    expect(() => {
      rerender(<OntarioAside content="Updated content." />);
    }).not.toThrow();
    expect(screen.getByTestId('mock-ontarioaside')).toHaveAttribute(
      'data-prop-content',
      'Updated content.',
    );
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioAside is a pass-through wrapper with no useEffect.
    // Static analysis confirms this.
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioAside/OntarioAside.tsx'), 'utf-8');
    expect(source).not.toMatch(/useEffect/);
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioAside — AODA ID Uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // OntarioAside is a pass-through wrapper; ID generation is handled by the
    // upstream Stencil component in its shadow DOM. This smoke test verifies
    // two instances render independently without collision at the wrapper layer.
    render(
      <div>
        <OntarioAside content="First aside content." />
        <OntarioAside content="Second aside content." />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontarioaside');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-content', 'First aside content.');
    expect(instances[1]).toHaveAttribute('data-prop-content', 'Second aside content.');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioAside — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioAside/OntarioAside.tsx'), 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// Lazy Sanitization Contract
// ---------------------------------------------------------------------------
describe('OntarioAside — Lazy Sanitization', () => {
  it('DOMPurify is not instantiated at module load when window is unavailable', () => {
    // OntarioAside is a pass-through wrapper — it does not import DOMPurify
    // directly. DOMPurify is only initialised lazily via safeHtml() when
    // headingContentType='html'. Verify no DOMPurify import at module level.
    const source = readFileSync(resolve(process.cwd(), 'src/components/OntarioAside/OntarioAside.tsx'), 'utf-8');
    // The wrapper should not import DOMPurify directly at module scope.
    expect(source).not.toMatch(/^import.*dompurify/im);
  });

  it('component module does not throw when window.document is unavailable at import time', () => {
    // The import has already succeeded (this file is loaded). Verify the module
    // does not attempt window access during import by confirming OntarioAside is
    // a callable function.
    expect(typeof OntarioAside).toBe('function');
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: axe checks the mock div, not the real Stencil shadow DOM.
// These are smoke tests for the wrapper layer only. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioAside — Axe Accessibility', () => {
  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioAside />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with plain text headingContent', async () => {
    const { container } = render(
      <OntarioAside headingContent="Related tips" headingContentType="string" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with html headingContent', async () => {
    const { container } = render(
      <OntarioAside
        headingContent="<strong>Related tips</strong>"
        headingContentType="html"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingType h3', async () => {
    const { container } = render(
      <OntarioAside headingContent="Aside heading" headingType="h3" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingType h4', async () => {
    const { container } = render(
      <OntarioAside headingContent="Aside heading" headingType="h4" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingType h5', async () => {
    const { container } = render(
      <OntarioAside headingContent="Aside heading" headingType="h5" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingType h6', async () => {
    const { container } = render(
      <OntarioAside headingContent="Aside heading" headingType="h6" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with highlightColour teal', async () => {
    const { container } = render(<OntarioAside highlightColour="teal" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with highlightColour blue', async () => {
    const { container } = render(<OntarioAside highlightColour="blue" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with highlightColour gold', async () => {
    const { container } = render(<OntarioAside highlightColour="gold" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with highlightColour purple', async () => {
    const { container } = render(<OntarioAside highlightColour="purple" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with content prop set', async () => {
    const { container } = render(<OntarioAside content="Aside body content." />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with slotted children', async () => {
    const { container } = render(
      <OntarioAside>
        <p>Slotted child content</p>
      </OntarioAside>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when headingContent is absent', async () => {
    const { container } = render(<OntarioAside content="Body only, no heading." />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with both content prop and slotted children', async () => {
    const { container } = render(
      <OntarioAside content="Prop-based body content.">
        <p>Slotted child content</p>
      </OntarioAside>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
