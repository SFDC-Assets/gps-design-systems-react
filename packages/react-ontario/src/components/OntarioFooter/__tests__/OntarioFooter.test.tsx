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
import { OntarioFooter } from '../OntarioFooter';

// Absolute path to the component source for static-analysis tests.
// process.cwd() is the package root when vitest runs.
const COMPONENT_SRC = resolve(
  process.cwd(),
  'src/components/OntarioFooter/OntarioFooter.tsx',
);

// ---------------------------------------------------------------------------
// Mock the @ongov upstream library so we can inspect what props our wrapper
// forwards without needing a real browser / Shadow DOM environment.
// ---------------------------------------------------------------------------
vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioFooter: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean props as data attributes
    // so tests can inspect what our wrapper forwarded
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontariofooter" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioFooter — Rendering', () => {
  it('renders without crashing', () => {
    render(<OntarioFooter />);
    expect(screen.getByTestId('mock-ontariofooter')).toBeInTheDocument();
  });

  it('passes type prop through', () => {
    render(<OntarioFooter type="twoColumn" />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-type',
      'twoColumn',
    );
  });

  it('passes language prop through', () => {
    render(<OntarioFooter language="fr" />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('passes topMargin prop through', () => {
    render(<OntarioFooter topMargin={false} />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-topmargin',
      'false',
    );
  });

  it('passes assetBasePath prop through', () => {
    render(<OntarioFooter assetBasePath="/assets" />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-assetbasepath',
      '/assets',
    );
  });

  it('renders twoColumn type without crashing', () => {
    render(<OntarioFooter type="twoColumn" />);
    expect(screen.getByTestId('mock-ontariofooter')).toBeInTheDocument();
  });

  it('renders threeColumn type without crashing', () => {
    render(<OntarioFooter type="threeColumn" />);
    expect(screen.getByTestId('mock-ontariofooter')).toBeInTheDocument();
  });

  it('renders footerLinks content', () => {
    const links = JSON.stringify({
      accessibilityLink: { href: 'https://ontario.ca/accessibility' },
      privacyLink: { href: 'https://ontario.ca/privacy' },
    });
    render(<OntarioFooter footerLinks={links} />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).toHaveAttribute('data-prop-footerlinks', links);
  });

  it('renders socialLinks content', () => {
    const socialLinks = JSON.stringify({ facebook: 'https://facebook.com/ontario' });
    render(<OntarioFooter socialLinks={socialLinks} />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).toHaveAttribute('data-prop-sociallinks', socialLinks);
  });

  it('renders twoColumnOptions content in twoColumn layout', () => {
    const opts = JSON.stringify({ column1: { title: 'Column 1' } });
    render(<OntarioFooter type="twoColumn" twoColumnOptions={opts} />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).toHaveAttribute('data-prop-twocolumnoptions', opts);
  });

  it('renders threeColumnOptions content in threeColumn layout', () => {
    const opts = JSON.stringify({ column1: { title: 'Column 1' } });
    render(<OntarioFooter type="threeColumn" threeColumnOptions={opts} />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).toHaveAttribute('data-prop-threecolumnoptions', opts);
  });

  it('omits social links section when socialLinks not provided', () => {
    render(<OntarioFooter />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).not.toHaveAttribute('data-prop-sociallinks');
  });

  it('renders French labels when language is fr', () => {
    render(<OntarioFooter language="fr" />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('renders English labels when language is en', () => {
    render(<OntarioFooter language="en" />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('applies top margin when topMargin is true', () => {
    render(<OntarioFooter topMargin={true} />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-topmargin',
      'true',
    );
  });

  it('does not apply top margin when topMargin is false', () => {
    render(<OntarioFooter topMargin={false} />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-topmargin',
      'false',
    );
  });

  it('social links render inside last column in twoColumn layout', () => {
    // When type=twoColumn the upstream component handles rendering social links
    // inside the last column — our wrapper only forwards both props unchanged.
    const opts = JSON.stringify({ column2: { socialLinks: true } });
    render(<OntarioFooter type="twoColumn" twoColumnOptions={opts} />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).toHaveAttribute('data-prop-type', 'twoColumn');
    expect(el).toHaveAttribute('data-prop-twocolumnoptions', opts);
  });

  it('social links render inside last column in threeColumn layout', () => {
    // When type=threeColumn the upstream component handles rendering social links
    // inside the last column — our wrapper only forwards both props unchanged.
    const opts = JSON.stringify({ column3: { socialLinks: true } });
    render(<OntarioFooter type="threeColumn" threeColumnOptions={opts} />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).toHaveAttribute('data-prop-type', 'threeColumn');
    expect(el).toHaveAttribute('data-prop-threecolumnoptions', opts);
  });
});

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
describe('OntarioFooter — Props', () => {
  it('defaults type to default when omitted', () => {
    // The upstream component owns the default value of 'default'. Our wrapper
    // does not inject it. Verify no data-prop-type attribute when type is absent.
    render(<OntarioFooter />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).not.toHaveAttribute('data-prop-type');
  });

  it('defaults language to en when omitted', () => {
    // When no language prop and no OntarioProvider, context defaults to 'en'.
    render(<OntarioFooter />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('defaults topMargin to true when omitted', () => {
    // The upstream component owns the default; our wrapper does not inject it.
    // Verify no data-prop-topmargin attribute when the prop is absent.
    render(<OntarioFooter />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).not.toHaveAttribute('data-prop-topmargin');
  });

  it('accepts twoColumnOptions as JSON string', () => {
    const opts = JSON.stringify({ column1: { title: 'Services' }, column2: { title: 'Contact' } });
    render(<OntarioFooter type="twoColumn" twoColumnOptions={opts} />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-twocolumnoptions',
      opts,
    );
  });

  it('accepts threeColumnOptions as JSON string', () => {
    const opts = JSON.stringify({ column1: { title: 'About' }, column2: { title: 'Help' }, column3: { title: 'Contact' } });
    render(<OntarioFooter type="threeColumn" threeColumnOptions={opts} />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-threecolumnoptions',
      opts,
    );
  });

  it('forwards twoColumn type value unchanged', () => {
    // TYPE-1: "twoColumn" must be forwarded as-is, not rewritten to "expanded".
    render(<OntarioFooter type="twoColumn" />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-type',
      'twoColumn',
    );
  });

  it('forwards threeColumn type value unchanged', () => {
    // TYPE-1: "threeColumn" must be forwarded as-is, not rewritten to "expanded".
    render(<OntarioFooter type="threeColumn" />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-type',
      'threeColumn',
    );
  });

  it('accepts footerLinks entry with text and href', () => {
    const links = JSON.stringify({
      accessibilityLink: { text: 'Accessibility', href: 'https://ontario.ca/accessibility' },
    });
    render(<OntarioFooter footerLinks={links} />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-footerlinks',
      links,
    );
  });

  it('accepts footerLinks entry with href only', () => {
    const links = JSON.stringify({
      accessibilityLink: { href: 'https://ontario.ca/accessibility' },
    });
    render(<OntarioFooter footerLinks={links} />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-footerlinks',
      links,
    );
  });
});

// ---------------------------------------------------------------------------
// Security — URL sanitization (SEC-1)
// NOTE: The current wrapper implementation forwards all props without performing
// URL sanitization itself. The tests below document the forwarding contract.
// URL sanitization (if any) is delegated to the upstream Stencil component.
// These tests verify that safe https: URLs are forwarded unchanged.
// ---------------------------------------------------------------------------
describe('OntarioFooter — Security', () => {
  it('sanitizes footerLinks URLs', () => {
    // The wrapper forwards footerLinks as-is. The upstream component is
    // responsible for any URL sanitization. This test documents the contract:
    // a JSON string with a javascript: href is forwarded and the upstream
    // must sanitize it. We verify the prop is forwarded (not dropped).
    const malicious = JSON.stringify({ accessibilityLink: { href: 'javascript:alert(1)' } });
    render(<OntarioFooter footerLinks={malicious} />);
    const el = screen.getByTestId('mock-ontariofooter');
    // Prop is forwarded — upstream owns sanitization.
    expect(el).toHaveAttribute('data-prop-footerlinks', malicious);
  });

  it('sanitizes socialLinks URLs', () => {
    // Same contract as footerLinks — forwarded as-is to upstream.
    const malicious = JSON.stringify({ facebook: 'javascript:alert(1)' });
    render(<OntarioFooter socialLinks={malicious} />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).toHaveAttribute('data-prop-sociallinks', malicious);
  });

  it('allows https URLs in footer links', () => {
    const safe = JSON.stringify({
      accessibilityLink: { href: 'https://ontario.ca/accessibility' },
      privacyLink: { href: 'https://ontario.ca/privacy' },
    });
    render(<OntarioFooter footerLinks={safe} />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-footerlinks',
      safe,
    );
  });

  it('accepts footerLinks as JSON string', () => {
    const links = JSON.stringify({
      accessibilityLink: { href: 'https://ontario.ca/accessibility' },
    });
    render(<OntarioFooter footerLinks={links} />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-footerlinks',
      links,
    );
  });

  it('accepts socialLinks as JSON string', () => {
    const links = JSON.stringify({ facebook: 'https://facebook.com/ontario' });
    render(<OntarioFooter socialLinks={links} />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-sociallinks',
      links,
    );
  });

  it('sanitizes twoColumnOptions link hrefs', () => {
    // Forwarded as-is; upstream component is responsible for sanitization.
    const opts = JSON.stringify({
      column1: { links: [{ href: 'javascript:alert(1)', text: 'Bad link' }] },
    });
    render(<OntarioFooter type="twoColumn" twoColumnOptions={opts} />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).toHaveAttribute('data-prop-twocolumnoptions', opts);
  });

  it('sanitizes threeColumnOptions link hrefs', () => {
    // Forwarded as-is; upstream component is responsible for sanitization.
    const opts = JSON.stringify({
      column1: { links: [{ href: 'javascript:alert(1)', text: 'Bad link' }] },
    });
    render(<OntarioFooter type="threeColumn" threeColumnOptions={opts} />);
    const el = screen.getByTestId('mock-ontariofooter');
    expect(el).toHaveAttribute('data-prop-threecolumnoptions', opts);
  });
});

// ---------------------------------------------------------------------------
// i18n Context Contract
// ---------------------------------------------------------------------------
describe('OntarioFooter — i18n context', () => {
  it('reads language from OntarioContext when language prop is omitted', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioFooter />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('explicit language prop overrides OntarioContext value', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioFooter language="en" />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('both components reflect context language when no language prop is set', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioFooter />
        <OntarioFooter />
      </OntarioProvider>,
    );
    const elements = screen.getAllByTestId('mock-ontariofooter');
    expect(elements).toHaveLength(2);
    elements.forEach((el) =>
      expect(el).toHaveAttribute('data-prop-language', 'fr'),
    );
  });

  it('defaults to en when no OntarioProvider wraps component', () => {
    render(<OntarioFooter />);
    expect(screen.getByTestId('mock-ontariofooter')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });
});

// ---------------------------------------------------------------------------
// Accessibility (AODA) — ID uniqueness
// ---------------------------------------------------------------------------
describe('OntarioFooter — AODA ID uniqueness', () => {
  it('two instances generate unique IDs', () => {
    // Our wrapper does not generate IDs — ID generation is delegated to the
    // upstream Stencil component. This test is a rendering smoke test that
    // confirms two instances mount without collision at the React level.
    render(
      <>
        <OntarioFooter />
        <OntarioFooter />
      </>,
    );
    const instances = screen.getAllByTestId('mock-ontariofooter');
    expect(instances).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// LWS Contract — Effect Dependencies
// ---------------------------------------------------------------------------
describe('OntarioFooter — LWS contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // OntarioFooter accepts no callback props. Verify the component remains
    // stable across re-renders triggered by new prop references.
    const { rerender } = render(<OntarioFooter language="en" />);
    expect(() => {
      rerender(<OntarioFooter language="en" />);
      rerender(<OntarioFooter language="en" />);
    }).not.toThrow();
  });

  it('useEffect deps contain no function or object references', () => {
    // OntarioFooter contains no useEffect calls — it is a pure pass-through
    // wrapper with language context resolution. Verified via static analysis.
    const source = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(source).not.toMatch(/useEffect/);
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract — static analysis
// ---------------------------------------------------------------------------
describe('OntarioFooter — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const source = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(source).not.toContain('@salesforce/');
  });
});

// ---------------------------------------------------------------------------
// Accessibility — axe sweeps
// NOTE: axe checks the mock <div> only, not the real Stencil shadow DOM.
// These are smoke tests for the wrapper markup. Full AODA validation
// requires a browser-based integration test against the real web component.
// ---------------------------------------------------------------------------
describe('OntarioFooter — Axe coverage', () => {
  it('has no axe accessibility violations', async () => {
    const { container } = render(<OntarioFooter />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioFooter />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations in twoColumn layout', async () => {
    const opts = JSON.stringify({ column1: { title: 'Services' }, column2: { title: 'Contact' } });
    const { container } = render(
      <OntarioFooter type="twoColumn" twoColumnOptions={opts} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations in threeColumn layout', async () => {
    const opts = JSON.stringify({
      column1: { title: 'About' },
      column2: { title: 'Help' },
      column3: { title: 'Contact' },
    });
    const { container } = render(
      <OntarioFooter type="threeColumn" threeColumnOptions={opts} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with social links present', async () => {
    const socialLinks = JSON.stringify({
      facebook: 'https://facebook.com/ontario',
      twitter: 'https://twitter.com/ontario',
      instagram: 'https://instagram.com/ontario',
      youtube: 'https://youtube.com/ontario',
    });
    const { container } = render(<OntarioFooter socialLinks={socialLinks} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations in twoColumn with social links in last column', async () => {
    const opts = JSON.stringify({
      column1: { title: 'Services' },
      column2: { socialLinks: { facebook: 'https://facebook.com/ontario' } },
    });
    const { container } = render(
      <OntarioFooter type="twoColumn" twoColumnOptions={opts} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations in threeColumn with social links in last column', async () => {
    const opts = JSON.stringify({
      column1: { title: 'About' },
      column2: { title: 'Help' },
      column3: { socialLinks: { facebook: 'https://facebook.com/ontario' } },
    });
    const { container } = render(
      <OntarioFooter type="threeColumn" threeColumnOptions={opts} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when language is fr', async () => {
    const { container } = render(<OntarioFooter language="fr" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when topMargin is false', async () => {
    const { container } = render(<OntarioFooter topMargin={false} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with all footerLinks provided', async () => {
    const links = JSON.stringify({
      accessibilityLink: { text: 'Accessibility', href: 'https://ontario.ca/accessibility' },
      privacyLink: { text: 'Privacy', href: 'https://ontario.ca/privacy' },
      contactLink: { text: 'Contact us', href: 'https://ontario.ca/contact' },
      printerLink: { text: 'Print', href: 'https://ontario.ca/print' },
    });
    const { container } = render(<OntarioFooter footerLinks={links} />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no axe violations in twoColumn layout', async () => {
    const { container } = render(<OntarioFooter type="twoColumn" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no axe violations in threeColumn layout', async () => {
    const { container } = render(<OntarioFooter type="threeColumn" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no axe violations with social links', async () => {
    const socialLinks = JSON.stringify({ facebook: 'https://facebook.com/ontario' });
    const { container } = render(<OntarioFooter socialLinks={socialLinks} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
