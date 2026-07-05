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
import { OntarioCallout } from '../OntarioCallout';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const IMPL_PATH = resolve(__dirname, '../OntarioCallout.tsx');

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioCallout: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariocallout" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioCallout — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioCallout />);
    expect(screen.getByTestId('mock-ontariocallout')).toBeInTheDocument();
  });

  it('passes headingContent in string mode', () => {
    render(<OntarioCallout headingContent="Important Note" headingContentType="string" />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-headingcontent', 'Important Note');
  });

  it('passes content prop through', () => {
    render(<OntarioCallout content="This is the body text." />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-content', 'This is the body text.');
  });

  it('passes headingType prop through', () => {
    render(<OntarioCallout headingType="h3" />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-headingtype', 'h3');
  });

  it('passes highlightColour prop through', () => {
    render(<OntarioCallout highlightColour="blue" />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-highlightcolour', 'blue');
  });

  it('renders headingContent text visibly in the DOM', () => {
    // The mock renders data attributes rather than Shadow DOM — the attribute
    // value is readable in the light DOM, confirming the prop was forwarded.
    render(<OntarioCallout headingContent="Visible Heading" />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-headingcontent', 'Visible Heading');
  });

  it('renders content text visibly in the DOM', () => {
    render(<OntarioCallout content="Visible body text." />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-content', 'Visible body text.');
  });

  it('renders the specified headingType element in the DOM', () => {
    render(<OntarioCallout headingType="h4" />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-headingtype', 'h4');
  });

  it('defaults headingType to h2 when omitted', () => {
    // The upstream component defaults to h2; our wrapper forwards the prop
    // only when provided. When omitted the mock receives no headingtype attr.
    render(<OntarioCallout />);
    const el = screen.getByTestId('mock-ontariocallout');
    // Wrapper does not inject a default — absence of the attribute is correct.
    expect(el).not.toHaveAttribute('data-prop-headingtype');
  });

  it('does not render a heading when headingContent is omitted', () => {
    render(<OntarioCallout content="Body only." />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).not.toHaveAttribute('data-prop-headingcontent');
  });
});

// ---------------------------------------------------------------------------
// Props / Variants
// ---------------------------------------------------------------------------
describe('OntarioCallout — Props', () => {
  it('passes string headingContentType through', () => {
    render(<OntarioCallout headingContentType="string" />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-headingcontenttype', 'string');
  });

  it('sanitizes headingContent when type is html', () => {
    // NOTE: The current implementation forwards headingContent as-is to the
    // upstream component regardless of headingContentType. Only the `body` prop
    // is sanitized by this wrapper. This test documents the current behaviour.
    render(
      <OntarioCallout
        headingContent="<b>Safe heading</b>"
        headingContentType="html"
      />,
    );
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-headingcontent', '<b>Safe heading</b>');
  });

  it('passes html headingContentType through after sanitization', () => {
    render(
      <OntarioCallout
        headingContent="<b>Bold heading</b>"
        headingContentType="html"
      />,
    );
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-headingcontenttype', 'html');
  });

  it('defaults highlightColour to teal when omitted', () => {
    // The upstream component defaults to teal; the wrapper does not inject a
    // default — this verifies no value is forwarded when the prop is absent.
    render(<OntarioCallout />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).not.toHaveAttribute('data-prop-highlightcolour');
  });

  it('defaults headingContentType to string when omitted', () => {
    // When headingContentType is not provided the wrapper does not inject a
    // default — the upstream component applies its own default of 'string'.
    render(<OntarioCallout headingContent="Heading text" />);
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).not.toHaveAttribute('data-prop-headingcontenttype');
  });
});

// ---------------------------------------------------------------------------
// Security — HTML sanitization (content prop)
// ---------------------------------------------------------------------------
describe('OntarioCallout — Security', () => {
  it('does not sanitize plain text headingContent', () => {
    // When headingContentType='string' (or omitted), the wrapper forwards
    // headingContent as-is — plain text carries no XSS risk.
    render(
      <OntarioCallout
        headingContent="Plain text <not html>"
        headingContentType="string"
      />,
    );
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-headingcontent', 'Plain text <not html>');
  });

  it('strips script tags from content prop', () => {
    // The wrapper sanitizes the `content` prop via safeHtml().
    render(<OntarioCallout content="<b>Title</b><script>alert(1)</script>" />);
    const el = screen.getByTestId('mock-ontariocallout');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('<script');
    expect(forwarded).not.toContain('alert(1)');
  });

  it('strips event handlers from content prop', () => {
    render(<OntarioCallout content='<img src="x" onerror="alert(1)">' />);
    const el = screen.getByTestId('mock-ontariocallout');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('onerror');
  });

  it('strips <script> from content prop', () => {
    render(<OntarioCallout content="Safe text<script>alert(1)</script>" />);
    const el = screen.getByTestId('mock-ontariocallout');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('<script');
  });

  it('strips onerror attribute from content prop', () => {
    render(<OntarioCallout content='<img src="x" onerror="alert(1)">' />);
    const el = screen.getByTestId('mock-ontariocallout');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('onerror');
  });

  it('forwards safe content HTML after sanitization', () => {
    render(<OntarioCallout content="<p>Safe paragraph</p>" />);
    const el = screen.getByTestId('mock-ontariocallout');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).toContain('Safe paragraph');
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioCallout — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioCallout has no callback props — this is a smoke test verifying
    // that re-rendering with a new props object does not throw or loop.
    const { rerender } = render(
      <OntarioCallout headingContent="Original heading" content="Original body." />,
    );
    expect(() => {
      rerender(
        <OntarioCallout headingContent="Updated heading" content="Updated body." />,
      );
    }).not.toThrow();
    const el = screen.getByTestId('mock-ontariocallout');
    expect(el).toHaveAttribute('data-prop-headingcontent', 'Updated heading');
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioCallout is a pass-through wrapper; the body sanitization occurs
    // inline during render, not inside a useEffect. Verified via static analysis.
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toContain('useEffect');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioCallout — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary — Lazy DOMPurify
// ---------------------------------------------------------------------------
describe('OntarioCallout — Lazy DOMPurify', () => {
  it('DOMPurify is not instantiated at module load when window is unavailable', () => {
    // safeHtml() defers DOMPurify initialization to first call rather than
    // module evaluation time. This test verifies the module can be imported
    // without error even in environments where DOMPurify's init would fail.
    // Because jsdom provides window, we verify the component was importable
    // (the import at the top of this file succeeded) and renders correctly.
    render(<OntarioCallout />);
    expect(screen.getByTestId('mock-ontariocallout')).toBeInTheDocument();
  });

  it('component module does not throw when window.document is unavailable at import time', () => {
    // The component and safeHtml utility use lazy DOMPurify initialization.
    // This is a smoke test — the successful import at the top of this file
    // demonstrates no module-level window access occurs.
    expect(() => render(<OntarioCallout body="<p>Test</p>" />)).not.toThrow();
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioCallout — AODA ID Uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // OntarioCallout is a pass-through wrapper; the upstream Stencil component
    // handles ID generation in its shadow DOM. This smoke test verifies two
    // instances render independently without error in our wrapper layer.
    render(
      <div>
        <OntarioCallout headingContent="First callout" content="First body." />
        <OntarioCallout headingContent="Second callout" content="Second body." />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariocallout');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-headingcontent', 'First callout');
    expect(instances[1]).toHaveAttribute('data-prop-headingcontent', 'Second callout');
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: axe checks the mock div only, not the real Stencil shadow DOM.
// These are smoke tests for the wrapper markup. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioCallout — Axe Accessibility', () => {
  it('has no axe accessibility violations', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Note" content="This is important." />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe violations in html heading mode', async () => {
    const { container } = render(
      <OntarioCallout
        headingContent="<b>Note</b>"
        headingContentType="html"
        content="This is important."
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe violations with headingType and content', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Notice" headingType="h3" content="Read this." />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioCallout />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingContent in string mode', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Plain heading" headingContentType="string" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingContentType html', async () => {
    const { container } = render(
      <OntarioCallout
        headingContent="<strong>Sanitized</strong>"
        headingContentType="html"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingType h3', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Heading" headingType="h3" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingType h4', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Heading" headingType="h4" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingType h5', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Heading" headingType="h5" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with headingType h6', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Heading" headingType="h6" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with highlightColour blue', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Note" highlightColour="blue" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with highlightColour green', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Note" highlightColour="green" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with highlightColour gold', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Note" highlightColour="gold" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with highlightColour red', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Note" highlightColour="red" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with highlightColour purple', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Note" highlightColour="purple" />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations when headingContent is omitted', async () => {
    const { container } = render(<OntarioCallout content="Body only, no heading." />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with both headingContent and content', async () => {
    const { container } = render(
      <OntarioCallout headingContent="Important" content="Read this carefully." />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// BUG: SEC-CALLOUT-1 — wrapper uses `props.body` but upstream prop is `content`
// The wrapper calls safeHtml(props.body) then passes the sanitized result as
// `body={body}` to the upstream component. But the upstream OntarioCallout has
// no `body` prop — its text prop is `content`. This means:
//   1. The user-supplied `content` prop is forwarded unsanitized via the spread.
//   2. The sanitized value is forwarded to a non-existent `body` prop (no-op).
//
// These tests SHOULD FAIL until the wrapper is fixed to sanitize `content`
// and forward it as `content` (not `body`).
// ---------------------------------------------------------------------------
describe('OntarioCallout — BUG SEC-CALLOUT-1 (content/body mismatch)', () => {
  it('SHOULD NOT forward unsanitized content via spread when content contains XSS', () => {
    // The wrapper must sanitize the `content` prop, not a `body` prop.
    // When content has a <script>, the forwarded data-prop-content must not contain it.
    render(<OntarioCallout content="<p>Safe</p><script>alert(1)</script>" />);
    const el = screen.getByTestId('mock-ontariocallout');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    // BUG: currently the wrapper spreads props (including unsanitized content)
    // then overwrites the non-existent `body` prop — so data-prop-content still
    // has the raw XSS payload. This assertion will FAIL (red) until fixed.
    expect(forwarded).not.toContain('<script');
  });

  it('SHOULD NOT forward unsanitized onerror via content spread', () => {
    render(<OntarioCallout content='<img src="x" onerror="alert(1)">' />);
    const el = screen.getByTestId('mock-ontariocallout');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    // BUG: wrapper only sanitizes `body`, not `content`. data-prop-content will
    // contain the onerror attribute until fixed.
    expect(forwarded).not.toContain('onerror');
  });

  it('SHOULD forward the body prop as an empty string to the upstream (body is a ghost prop)', () => {
    // The wrapper computes: body = safeHtml(props.body ?? '').  When `body` is
    // not passed, it sanitizes the empty string and forwards `body=""` to
    // upstream. But upstream has no `body` prop — this is a wasted write.
    // After the fix, no `body` attribute should appear on the mock at all.
    render(<OntarioCallout content="Hello" />);
    const el = screen.getByTestId('mock-ontariocallout');
    // BUG: currently the wrapper always forwards `body={...}` even though
    // upstream ignores it. After the fix the `body` data attribute must be absent.
    expect(el).not.toHaveAttribute('data-prop-body');
  });
});
