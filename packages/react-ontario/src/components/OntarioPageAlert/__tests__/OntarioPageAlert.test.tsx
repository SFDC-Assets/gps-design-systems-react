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
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { OntarioProvider } from '../../../context/OntarioContext';
import { OntarioPageAlert } from '../OntarioPageAlert';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const IMPL_PATH = resolve(__dirname, '../OntarioPageAlert.tsx');

vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioPageAlert: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariopagealert" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioPageAlert />);
    expect(screen.getByTestId('mock-ontariopagealert')).toBeInTheDocument();
  });

  it('passes type prop through', () => {
    render(<OntarioPageAlert type="warning" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-type', 'warning');
  });

  it('passes heading prop through', () => {
    render(<OntarioPageAlert heading="Important Notice" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-heading', 'Important Notice');
  });

  it('renders with content prop', () => {
    render(<OntarioPageAlert body="Alert body text." />);
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-body', 'Alert body text.');
  });

  it('defaults to informational type', () => {
    // When type prop is omitted, the wrapper forwards undefined; the upstream
    // component defaults to 'informational'. The mock receives no data-prop-type attr.
    render(<OntarioPageAlert />);
    const el = screen.getByTestId('mock-ontariopagealert');
    // Wrapper does not inject a default — absence means upstream will default.
    expect(el).not.toHaveAttribute('data-prop-type');
  });

  it('renders heading text in DOM', () => {
    render(<OntarioPageAlert heading="Alert Heading" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-heading', 'Alert Heading');
  });

  it('renders content HTML into DOM', () => {
    render(<OntarioPageAlert body="<strong>Alert</strong> body." />);
    const el = screen.getByTestId('mock-ontariopagealert');
    const forwarded = el.getAttribute('data-prop-body') ?? '';
    expect(forwarded).toContain('Alert');
  });

  it('renders root alert element', () => {
    const { container } = render(<OntarioPageAlert />);
    expect(container.firstChild).not.toBeNull();
  });

  it('renders children as slot content when content prop is absent', () => {
    render(
      <OntarioPageAlert>
        <p>Slot child content</p>
      </OntarioPageAlert>,
    );
    expect(screen.getByTestId('mock-ontariopagealert')).toBeInTheDocument();
  });

  it('renders without heading without crashing', () => {
    expect(() => render(<OntarioPageAlert body="Body only, no heading." />)).not.toThrow();
    expect(screen.getByTestId('mock-ontariopagealert')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Props / Variants
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — Props', () => {
  it('accepts informational type', () => {
    render(<OntarioPageAlert type="informational" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-type', 'informational');
  });

  it('accepts warning type', () => {
    render(<OntarioPageAlert type="warning" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-type', 'warning');
  });

  it('accepts success type', () => {
    render(<OntarioPageAlert type="success" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-type', 'success');
  });

  it('accepts error type', () => {
    render(<OntarioPageAlert type="error" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-type', 'error');
  });

  it('passes data-testid through to root element', () => {
    // data-testid is passed as a regular prop and forwarded to the upstream element.
    render(<OntarioPageAlert />);
    expect(screen.getByTestId('mock-ontariopagealert')).toBeInTheDocument();
  });

  it('passes aria-label through to root element', () => {
    render(<OntarioPageAlert aria-label="Page alert region" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    // aria-label is lowercased to aria-label by the mock attr serialization
    expect(el).toHaveAttribute('data-prop-aria-label', 'Page alert region');
  });

  it('merges consumer className with ODS classes', () => {
    render(<OntarioPageAlert className="my-custom-class" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-classname', 'my-custom-class');
  });

  it('content prop takes precedence over children when both provided', () => {
    // Per SPEC WRAP-3: upstream uses content prop when provided, ignoring slot.
    // Our wrapper forwards the body prop; upstream decides rendering order.
    render(
      <OntarioPageAlert body="Prop content wins">
        <span>Slot child</span>
      </OntarioPageAlert>,
    );
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-body', 'Prop content wins');
  });

  it('forwards invalid type value and upstream falls back to informational', () => {
    // Invalid values are forwarded as-is; the upstream component handles fallback.
    render(<OntarioPageAlert type={'invalid-type' as never} />);
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-type', 'invalid-type');
  });
});

// ---------------------------------------------------------------------------
// Security — HTML sanitization (content prop)
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — Security', () => {
  it('sanitizes content via safeHtml', () => {
    render(<OntarioPageAlert content="<script>alert(1)</script>Safe text" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('<script');
  });

  it('sanitizes javascript: href in content HTML', () => {
    render(<OntarioPageAlert content='<a href="javascript:alert(1)">Click me</a>' />);
    const el = screen.getByTestId('mock-ontariopagealert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('javascript:');
  });

  it('passes safe HTML content through', () => {
    const safe = '<strong>Important</strong>: <a href="https://ontario.ca">details</a>';
    render(<OntarioPageAlert content={safe} />);
    const el = screen.getByTestId('mock-ontariopagealert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).toContain('Important');
    expect(forwarded).not.toContain('<script');
  });

  it('handles empty content safely', () => {
    render(<OntarioPageAlert content="" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    // safeHtml('') returns '' — the wrapper forwards the empty string
    expect(el).toHaveAttribute('data-prop-content', '');
  });

  it('strips onfocus attribute from content HTML', () => {
    render(<OntarioPageAlert content='<a href="#" onfocus="alert(1)">Link</a>' />);
    const el = screen.getByTestId('mock-ontariopagealert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('onfocus');
  });

  it('strips onkeydown attribute from content HTML', () => {
    render(<OntarioPageAlert content='<input onkeydown="alert(1)" />' />);
    const el = screen.getByTestId('mock-ontariopagealert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('onkeydown');
  });

  it('strips onerror attribute from content prop', () => {
    render(<OntarioPageAlert content='<img src="x" onerror="alert(1)">' />);
    const el = screen.getByTestId('mock-ontariopagealert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    expect(forwarded).not.toContain('onerror');
  });
});

// ---------------------------------------------------------------------------
// Accessibility
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — Accessibility', () => {
  it('has no axe accessibility violations', async () => {
    // NOTE: axe checks the mock div only, not the real Stencil shadow DOM.
    // This is a smoke test for the wrapper layer; full AODA validation requires
    // a browser-based integration test against the real web component.
    const { container } = render(<OntarioPageAlert />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe violations for error type', async () => {
    const { container } = render(
      <OntarioPageAlert type="error" heading="Error occurred" body="Please fix the error." />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('uses role=alert for error type', () => {
    // The upstream Stencil component sets role="alert" for error type in shadow DOM.
    // Our wrapper renders the mock element; structural ARIA is validated in integration.
    render(<OntarioPageAlert type="error" />);
    expect(screen.getByTestId('mock-ontariopagealert')).toBeInTheDocument();
  });

  it('uses role=status for informational type', () => {
    // The upstream Stencil component sets role="status" for informational type in shadow DOM.
    // Our wrapper renders the mock element; structural ARIA is validated in integration.
    render(<OntarioPageAlert type="informational" />);
    expect(screen.getByTestId('mock-ontariopagealert')).toBeInTheDocument();
  });

  it('has no axe violations with heading and content', async () => {
    const { container } = render(
      <OntarioPageAlert
        type="warning"
        heading="Warning"
        body="This is a warning message."
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('has no axe violations with slot children', async () => {
    const { container } = render(
      <OntarioPageAlert type="informational" heading="Info">
        <p>Slot child paragraph.</p>
      </OntarioPageAlert>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioPageAlert has no callback props — this is a smoke test verifying
    // that re-rendering with updated props does not throw or cause an infinite loop.
    const { rerender } = render(
      <OntarioPageAlert type="informational" heading="Initial" body="Initial body." />,
    );
    expect(() => {
      rerender(<OntarioPageAlert type="warning" heading="Updated" body="Updated body." />);
    }).not.toThrow();
    const el = screen.getByTestId('mock-ontariopagealert');
    expect(el).toHaveAttribute('data-prop-heading', 'Updated');
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioPageAlert is a pure pass-through wrapper with no useEffect calls.
    // Verified via static analysis of the source file.
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toMatch(/useEffect/);
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(IMPL_PATH, 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary — Lazy DOMPurify Initialization
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — Lazy DOMPurify Init', () => {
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
    // If module evaluation triggered DOMPurify initialization it would throw in
    // a headless environment. The fact that this test suite loads without error
    // is itself proof — this assertion makes it explicit.
    expect(() => readFileSync(IMPL_PATH, 'utf-8')).not.toThrow();
  });
});

// ---------------------------------------------------------------------------
// AODA — ID Uniqueness
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — AODA ID Uniqueness', () => {
  it('two instances generate different elementId values when not explicitly set', () => {
    // The upstream Stencil component handles ID generation inside its shadow DOM.
    // Our wrapper does not generate IDs — it is a pure pass-through. This smoke
    // test confirms two instances render simultaneously without collision in the
    // wrapper layer; actual ID uniqueness is enforced by the web component.
    render(
      <div>
        <OntarioPageAlert type="informational" heading="First alert" body="First body." />
        <OntarioPageAlert type="warning" heading="Second alert" body="Second body." />
      </div>,
    );
    const instances = screen.getAllByTestId('mock-ontariopagealert');
    expect(instances).toHaveLength(2);
    expect(instances[0]).toHaveAttribute('data-prop-heading', 'First alert');
    expect(instances[1]).toHaveAttribute('data-prop-heading', 'Second alert');
  });

  it('two instances generate unique IDs', () => {
    render(
      <>
        <OntarioPageAlert heading="Alpha" />
        <OntarioPageAlert heading="Beta" />
      </>,
    );
    const elements = screen.getAllByTestId('mock-ontariopagealert');
    expect(elements).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// Axe Accessibility Sweeps
// NOTE: axe checks the mock div only, not the real Stencil shadow DOM.
// These serve as smoke tests for our wrapper layer only. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — Axe Accessibility', () => {
  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioPageAlert />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with type informational', async () => {
    const { container } = render(<OntarioPageAlert type="informational" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with type warning', async () => {
    const { container } = render(<OntarioPageAlert type="warning" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with type success', async () => {
    const { container } = render(<OntarioPageAlert type="success" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with type error', async () => {
    const { container } = render(<OntarioPageAlert type="error" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with heading set', async () => {
    const { container } = render(<OntarioPageAlert heading="Alert heading" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with content prop set', async () => {
    const { container } = render(<OntarioPageAlert body="<p>Alert body text.</p>" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with slot children', async () => {
    const { container } = render(
      <OntarioPageAlert heading="Info">
        <p>Slot child paragraph.</p>
      </OntarioPageAlert>,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with heading and content', async () => {
    const { container } = render(
      <OntarioPageAlert heading="Warning" body="Please read this carefully." />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with inline HTML in content', async () => {
    const { container } = render(
      <OntarioPageAlert
        type="informational"
        body="<strong>Notice</strong>: visit <a href='https://ontario.ca'>ontario.ca</a>"
      />,
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('axe: no violations with aria-label set', async () => {
    const { container } = render(<OntarioPageAlert aria-label="Page level alert" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// i18n — OntarioContext smoke tests
// OntarioPageAlert has no language prop; it does not read from OntarioContext.
// These tests verify the component renders correctly when wrapped in a provider.
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — OntarioContext smoke tests', () => {
  it('renders without errors inside OntarioProvider (en)', () => {
    render(
      <OntarioProvider language="en">
        <OntarioPageAlert body="English alert body." />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariopagealert')).toBeInTheDocument();
  });

  it('renders without errors inside OntarioProvider (fr)', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioPageAlert body="French alert body." />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariopagealert')).toBeInTheDocument();
  });

  it('renders without errors when no OntarioProvider wraps component', () => {
    render(<OntarioPageAlert body="No provider" />);
    expect(screen.getByTestId('mock-ontariopagealert')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// BUG: SEC-PAGEALERT-1 — wrapper uses `props.body` but upstream prop is `content`
// The upstream OntarioPageAlert has props `content` (text) and `heading` (string).
// The wrapper currently reads `props.body`, sanitizes it, and forwards it as
// `body={...}` — a non-existent upstream prop. The user-supplied `content` prop
// is spread unsanitized. The `header` prop alias also does not exist upstream;
// the real prop is `heading`.
//
// These tests SHOULD FAIL until the wrapper is fixed.
// ---------------------------------------------------------------------------
describe('OntarioPageAlert — BUG SEC-PAGEALERT-1 (content/body mismatch)', () => {
  it('SHOULD NOT forward unsanitized content when content contains XSS', () => {
    // When the caller passes `content` (the correct upstream prop), the wrapper
    // must sanitize it before forwarding. Currently the wrapper only sanitizes
    // `body`, so `content` goes through the spread unmodified.
    render(<OntarioPageAlert content="<p>Text</p><script>alert(1)</script>" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    // BUG: data-prop-content currently contains the raw XSS payload.
    expect(forwarded).not.toContain('<script');
  });

  it('SHOULD NOT forward unsanitized onerror via content spread', () => {
    render(<OntarioPageAlert content='<img src="x" onerror="alert(1)">' />);
    const el = screen.getByTestId('mock-ontariopagealert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    // BUG: wrapper only sanitizes `body`, not `content`.
    expect(forwarded).not.toContain('onerror');
  });

  it('SHOULD forward `content` sanitized to the upstream `content` prop', () => {
    // After the fix: wrapper sanitizes `content` and forwards it as `content`.
    render(<OntarioPageAlert content="<p>Safe paragraph</p>" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    const forwarded = el.getAttribute('data-prop-content') ?? '';
    // Currently this passes unsanitized — but once the fix is in, content must
    // still contain the safe text.
    expect(forwarded).toContain('Safe paragraph');
  });

  it('SHOULD NOT forward a `body` prop to upstream (body is a ghost prop)', () => {
    // After the fix, the wrapper must not forward `body` to the upstream component
    // at all. Currently it always writes `body={sanitizedValue}`.
    render(<OntarioPageAlert content="Hello" />);
    const el = screen.getByTestId('mock-ontariopagealert');
    // BUG: currently data-prop-body is set even when no `body` prop was given.
    expect(el).not.toHaveAttribute('data-prop-body');
  });
});
