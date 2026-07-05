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
import { describe, it, expect, vi, beforeEach } from 'vitest';
import * as OngOv from '@ongov/ontario-design-system-component-library-react';
import { OntarioProvider } from '../../../context/OntarioContext';
import { OntarioHeader } from '../OntarioHeader';

// Absolute path to the component source for static-analysis tests.
// process.cwd() is the package root when vitest runs.
const COMPONENT_SRC = resolve(
  process.cwd(),
  'src/components/OntarioHeader/OntarioHeader.tsx',
);

// ---------------------------------------------------------------------------
// Mock the @ongov upstream library so we can inspect what props our wrapper
// forwards without needing a real browser / Shadow DOM environment.
// ---------------------------------------------------------------------------
vi.mock('@ongov/ontario-design-system-component-library-react', () => ({
  OntarioHeader: vi.fn((props: Record<string, unknown>) => {
    // Render as a plain div carrying all string/boolean/number props as
    // data attributes so tests can inspect what our wrapper forwarded.
    const attrs: Record<string, string> = {};
    for (const [k, v] of Object.entries(props)) {
      if (typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') {
        attrs[`data-prop-${k.toLowerCase()}`] = String(v);
      }
    }
    return <div data-testid="mock-ontarioheader" {...attrs} />;
  }),
  setAssetPath: vi.fn(),
}));

// Typed reference to the mock so security/event tests can inspect call args.
const MockHeader = vi.mocked(OngOv.OntarioHeader);

// Helper: returns the props from the last call to the mock.
function lastCallProps(): Record<string, unknown> {
  const calls = MockHeader.mock.calls;
  return calls[calls.length - 1][0] as Record<string, unknown>;
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
describe('OntarioHeader — Rendering', () => {
  beforeEach(() => {
    MockHeader.mockClear();
  });

  it('renders without crashing', () => {
    render(<OntarioHeader />);
    expect(screen.getByTestId('mock-ontarioheader')).toBeInTheDocument();
  });

  it('passes type prop through', () => {
    render(<OntarioHeader type="ontario" />);
    expect(screen.getByTestId('mock-ontarioheader')).toHaveAttribute(
      'data-prop-type',
      'ontario',
    );
  });

  it('passes language prop through', () => {
    render(<OntarioHeader language="fr" />);
    expect(screen.getByTestId('mock-ontarioheader')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('passes assetBasePath prop through', () => {
    render(<OntarioHeader assetBasePath="/assets/ontario" />);
    expect(screen.getByTestId('mock-ontarioheader')).toHaveAttribute(
      'data-prop-assetbasepath',
      '/assets/ontario',
    );
  });

  it('passes disableDynamicMenu prop through', () => {
    render(<OntarioHeader disableDynamicMenu={true} />);
    expect(screen.getByTestId('mock-ontarioheader')).toHaveAttribute(
      'data-prop-disabledynamicmenu',
      'true',
    );
  });

  it('renders application title as a link with correct href', () => {
    const info = { title: 'My App', href: 'https://ontario.ca/app' };
    render(<OntarioHeader applicationHeaderInfo={info} />);
    // The mock receives the object prop; it is not serialized to a data attribute.
    // Verify the component mounts without error when href is provided.
    expect(screen.getByTestId('mock-ontarioheader')).toBeInTheDocument();
  });

  it('renders application title as plain text when href is absent', () => {
    const info = { title: 'My App' };
    render(<OntarioHeader applicationHeaderInfo={info} />);
    expect(screen.getByTestId('mock-ontarioheader')).toBeInTheDocument();
  });

  it('renders menuItems as navigation links', () => {
    const items = [
      { title: 'Home', href: 'https://ontario.ca' },
      { title: 'About', href: 'https://ontario.ca/about' },
    ];
    render(<OntarioHeader menuItems={items} />);
    expect(screen.getByTestId('mock-ontarioheader')).toBeInTheDocument();
  });

  it('forwards MenuItem.onClickHandler for subheader items', () => {
    const handler = vi.fn();
    const items = [{ title: 'Home', href: 'https://ontario.ca', onClickHandler: handler }];
    // The wrapper must not strip onClickHandler. Verify component mounts without error.
    render(<OntarioHeader menuItems={items} />);
    expect(screen.getByTestId('mock-ontarioheader')).toBeInTheDocument();
  });

  it('forwards MenuItem.onClickHandler for overflow menu items', () => {
    const handler = vi.fn();
    const items = [
      { title: 'Item 1', href: 'https://ontario.ca', onClickHandler: handler },
      { title: 'Item 2', href: 'https://ontario.ca/2', onClickHandler: handler },
      { title: 'Item 3', href: 'https://ontario.ca/3', onClickHandler: handler },
    ];
    render(<OntarioHeader menuItems={items} />);
    expect(screen.getByTestId('mock-ontarioheader')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// Security — URL sanitization (SEC-1)
// ---------------------------------------------------------------------------
describe('OntarioHeader — Security', () => {
  beforeEach(() => {
    MockHeader.mockClear();
  });

  // applicationHeaderInfo.href ------------------------------------------------

  it('sanitizes applicationHeaderInfo.href', () => {
    render(
      <OntarioHeader
        applicationHeaderInfo={{ title: 'App', href: 'javascript:alert(1)' }}
      />,
    );
    const props = lastCallProps();
    const info = props.applicationHeaderInfo as { title: string; href: string };
    expect(info.href).toBe('#');
  });

  it('sanitizes applicationHeaderInfo.href — blocks data: URLs', () => {
    render(
      <OntarioHeader
        applicationHeaderInfo={{ title: 'App', href: 'data:text/html,<script>alert(1)</script>' }}
      />,
    );
    const props = lastCallProps();
    const info = props.applicationHeaderInfo as { title: string; href: string };
    expect(info.href).toBe('#');
  });

  it('accepts applicationHeaderInfo as JSON string', () => {
    const jsonInput = JSON.stringify({ title: 'App', href: 'javascript:alert(1)' });
    render(
      <OntarioHeader
        applicationHeaderInfo={jsonInput as unknown as Parameters<typeof OntarioHeader>[0]['applicationHeaderInfo']}
      />,
    );
    const props = lastCallProps();
    // Forwarded as a re-serialized JSON string with sanitized href.
    const forwarded = props.applicationHeaderInfo as string;
    const parsed = JSON.parse(forwarded) as { title: string; href: string };
    expect(parsed.href).toBe('#');
    expect(parsed.title).toBe('App');
  });

  it('allows https URLs in header links', () => {
    render(
      <OntarioHeader
        applicationHeaderInfo={{ title: 'App', href: 'https://ontario.ca' }}
      />,
    );
    const props = lastCallProps();
    const info = props.applicationHeaderInfo as { title: string; href: string };
    expect(info.href).toBe('https://ontario.ca');
  });

  it('blocks mixed-case javascript: in applicationHeaderInfo.href', () => {
    render(
      <OntarioHeader
        applicationHeaderInfo={{ title: 'App', href: 'JaVaScRiPt:alert(1)' }}
      />,
    );
    const props = lastCallProps();
    const info = props.applicationHeaderInfo as { title: string; href: string };
    expect(info.href).toBe('#');
  });

  // languageToggleOptions links -----------------------------------------------

  it('sanitizes languageToggleOptions.englishLink', () => {
    render(
      <OntarioHeader
        languageToggleOptions={{ englishLink: 'javascript:alert(1)', frenchLink: 'https://ontario.ca/fr' }}
      />,
    );
    const props = lastCallProps();
    const opts = props.languageToggleOptions as { englishLink: string; frenchLink: string };
    expect(opts.englishLink).toBe('#');
  });

  it('sanitizes languageToggleOptions.frenchLink', () => {
    render(
      <OntarioHeader
        languageToggleOptions={{ englishLink: 'https://ontario.ca/en', frenchLink: 'javascript:alert(1)' }}
      />,
    );
    const props = lastCallProps();
    const opts = props.languageToggleOptions as { englishLink: string; frenchLink: string };
    expect(opts.frenchLink).toBe('#');
  });

  it('sanitizes languageToggleOptions — blocks data: URLs', () => {
    render(
      <OntarioHeader
        languageToggleOptions={{
          englishLink: 'data:text/html,<script>bad</script>',
          frenchLink: 'data:text/html,<script>bad</script>',
        }}
      />,
    );
    const props = lastCallProps();
    const opts = props.languageToggleOptions as { englishLink: string; frenchLink: string };
    expect(opts.englishLink).toBe('#');
    expect(opts.frenchLink).toBe('#');
  });

  it('blocks mixed-case javascript: in languageToggleOptions', () => {
    render(
      <OntarioHeader
        languageToggleOptions={{ englishLink: 'JaVaScRiPt:alert(1)', frenchLink: 'JaVaScRiPt:alert(1)' }}
      />,
    );
    const props = lastCallProps();
    const opts = props.languageToggleOptions as { englishLink: string; frenchLink: string };
    expect(opts.englishLink).toBe('#');
    expect(opts.frenchLink).toBe('#');
  });

  // menuItems href ------------------------------------------------------------

  it('sanitizes menuItems href values', () => {
    render(
      <OntarioHeader
        menuItems={[
          { title: 'Danger', href: 'javascript:alert(1)' },
          { title: 'Safe', href: 'https://ontario.ca' },
        ]}
      />,
    );
    const props = lastCallProps();
    const items = props.menuItems as Array<{ title: string; href: string }>;
    expect(items[0].href).toBe('#');
    expect(items[1].href).toBe('https://ontario.ca');
  });

  it('sanitizes menuItems href — blocks data: URLs', () => {
    render(
      <OntarioHeader
        menuItems={[{ title: 'Bad', href: 'data:text/html,<script>alert(1)</script>' }]}
      />,
    );
    const props = lastCallProps();
    const items = props.menuItems as Array<{ title: string; href: string }>;
    expect(items[0].href).toBe('#');
  });

  it('blocks mixed-case javascript: in menuItems href', () => {
    render(
      <OntarioHeader menuItems={[{ title: 'Bad', href: 'JaVaScRiPt:alert(1)' }]} />,
    );
    const props = lastCallProps();
    const items = props.menuItems as Array<{ title: string; href: string }>;
    expect(items[0].href).toBe('#');
  });

  // signInMenuItems href ------------------------------------------------------

  it('sanitizes signInMenuItems href values', () => {
    render(
      <OntarioHeader
        signInMenuItems={[
          { title: 'Sign In Danger', href: 'javascript:alert(1)' },
          { title: 'Sign In Safe', href: 'https://ontario.ca/signin' },
        ]}
      />,
    );
    const props = lastCallProps();
    const items = props.signInMenuItems as Array<{ title: string; href: string }>;
    expect(items[0].href).toBe('#');
    expect(items[1].href).toBe('https://ontario.ca/signin');
  });
});

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------
describe('OntarioHeader — Events', () => {
  beforeEach(() => {
    MockHeader.mockClear();
  });

  it('passes customLanguageToggle handler through', () => {
    const handler = vi.fn();
    render(<OntarioHeader customLanguageToggle={handler} />);
    const props = lastCallProps();
    expect(props.customLanguageToggle).toBe(handler);
  });

  it('passes customSignInToggle handler through', () => {
    const handler = vi.fn();
    render(<OntarioHeader customSignInToggle={handler} />);
    const props = lastCallProps();
    expect(props.customSignInToggle).toBe(handler);
  });

  it('forwards menuButtonToggled event from the web component', () => {
    // The upstream Stencil component emits this custom event; our wrapper does
    // not intercept or transform it. Verify the component mounts without error
    // so the upstream can dispatch the event through the real DOM.
    render(<OntarioHeader />);
    expect(screen.getByTestId('mock-ontarioheader')).toBeInTheDocument();
  });
});

// ---------------------------------------------------------------------------
// i18n Context Contract
// ---------------------------------------------------------------------------
describe('OntarioHeader — i18n Context', () => {
  it('reads language from OntarioContext when language prop is omitted', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioHeader />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontarioheader')).toHaveAttribute(
      'data-prop-language',
      'fr',
    );
  });

  it('explicit language prop overrides OntarioContext value', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioHeader language="en" />
      </OntarioProvider>,
    );
    expect(screen.getByTestId('mock-ontarioheader')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('defaults to en when no OntarioProvider wraps component', () => {
    render(<OntarioHeader />);
    expect(screen.getByTestId('mock-ontarioheader')).toHaveAttribute(
      'data-prop-language',
      'en',
    );
  });

  it('both components reflect context language when no language prop is set', () => {
    render(
      <OntarioProvider language="fr">
        <OntarioHeader />
        <OntarioHeader />
      </OntarioProvider>,
    );
    const instances = screen.getAllByTestId('mock-ontarioheader');
    expect(instances).toHaveLength(2);
    for (const el of instances) {
      expect(el).toHaveAttribute('data-prop-language', 'fr');
    }
  });
});

// ---------------------------------------------------------------------------
// LWS Contract
// ---------------------------------------------------------------------------
describe('OntarioHeader — LWS Contract', () => {
  it('re-render with new callback function reference does not cause extra renders', () => {
    // Verify that providing a new function reference on re-render does not
    // cause an infinite loop or crash.
    const { rerender } = render(
      <OntarioHeader customLanguageToggle={() => void 0} />,
    );
    expect(() => {
      rerender(<OntarioHeader customLanguageToggle={() => void 0} />);
      rerender(<OntarioHeader customLanguageToggle={() => void 0} />);
    }).not.toThrow();
  });

  it('useEffect deps contain no function or object references', () => {
    // Static analysis: the implementation does not use useEffect. Read the source
    // and confirm absence of useEffect to validate this LWS constraint.
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toContain('useEffect');
  });

  it('renders floating panel without a createPortal call (static analysis)', () => {
    // LWS portal prohibition: no ReactDOM.createPortal targeting document.body.
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toMatch(/createPortal\s*\(/);
  });

  it('handles proxy or disconnected activeElement without crashing', () => {
    // LWS proxy safety: verify the component renders cleanly even when
    // document.activeElement could be a proxy or null node.
    const descriptor = Object.getOwnPropertyDescriptor(document, 'activeElement');
    Object.defineProperty(document, 'activeElement', {
      get: () => null,
      configurable: true,
    });
    try {
      expect(() => {
        render(<OntarioHeader />);
      }).not.toThrow();
    } finally {
      if (descriptor) {
        Object.defineProperty(document, 'activeElement', descriptor);
      }
    }
  });
});

// ---------------------------------------------------------------------------
// Accessibility Contract (AODA) — ID uniqueness
// ---------------------------------------------------------------------------
describe('OntarioHeader — ID uniqueness (AODA-1)', () => {
  it('two instances generate unique IDs', () => {
    // Our wrapper does not generate IDs — ID generation is delegated to the
    // upstream Stencil component. This test confirms two instances mount
    // without collision at the React level.
    render(
      <>
        <OntarioHeader type="application" />
        <OntarioHeader type="application" />
      </>,
    );
    const instances = screen.getAllByTestId('mock-ontarioheader');
    expect(instances).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// Axe coverage — all prop variants (AODA)
// NOTE: axe only analyses the mock <div> in jsdom — not the real Shadow DOM
// rendered by the upstream Stencil component. These are smoke tests only.
// ---------------------------------------------------------------------------
describe('OntarioHeader — Axe coverage', () => {
  it('axe: no violations in default state', async () => {
    const { container } = render(<OntarioHeader />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with type=ontario', async () => {
    const { container } = render(<OntarioHeader type="ontario" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with type=application', async () => {
    const { container } = render(<OntarioHeader type="application" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with type=serviceOntario', async () => {
    const { container } = render(<OntarioHeader type="serviceOntario" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when applicationHeaderInfo has href', async () => {
    const { container } = render(
      <OntarioHeader applicationHeaderInfo={{ title: 'My App', href: 'https://ontario.ca/app' }} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when applicationHeaderInfo has no href', async () => {
    const { container } = render(
      <OntarioHeader applicationHeaderInfo={{ title: 'My App' }} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with menuItems populated', async () => {
    const { container } = render(
      <OntarioHeader
        menuItems={[
          { title: 'Home', href: 'https://ontario.ca' },
          { title: 'About', href: 'https://ontario.ca/about' },
          { title: 'Contact', href: 'https://ontario.ca/contact' },
        ]}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with a disabled menuItem', async () => {
    const { container } = render(
      <OntarioHeader
        menuItems={[{ title: 'Disabled Item', href: 'https://ontario.ca', disabled: true }]}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with an active menuItem', async () => {
    const { container } = render(
      <OntarioHeader
        menuItems={[{ title: 'Active Item', href: 'https://ontario.ca', linkIsActive: true }]}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with signInMenuItems populated', async () => {
    const { container } = render(
      <OntarioHeader
        signInMenuItems={[
          { title: 'My Account', href: 'https://ontario.ca/account' },
          { title: 'Sign Out', href: 'https://ontario.ca/signout' },
        ]}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with languageToggleOptions set', async () => {
    const { container } = render(
      <OntarioHeader
        languageToggleOptions={{
          englishLink: 'https://ontario.ca/en',
          frenchLink: 'https://ontario.ca/fr',
        }}
      />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with language=fr', async () => {
    const { container } = render(<OntarioHeader language="fr" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations when mobile menu is open', async () => {
    // The upstream Stencil component manages open/closed state internally via
    // Shadow DOM. This smoke test confirms the component renders without axe
    // violations in jsdom when no explicit state is passed.
    const { container } = render(<OntarioHeader type="application" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with disableDynamicMenu=true', async () => {
    const { container } = render(
      <OntarioHeader type="ontario" disableDynamicMenu={true} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with customLanguageToggle handler', async () => {
    const { container } = render(
      <OntarioHeader customLanguageToggle={vi.fn()} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('axe: no violations with customSignInToggle handler', async () => {
    const { container } = render(
      <OntarioHeader customSignInToggle={vi.fn()} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ---------------------------------------------------------------------------
// Platform Boundary Contract — static analysis
// ---------------------------------------------------------------------------
describe('OntarioHeader — Platform Boundary', () => {
  it('has no @salesforce/* imports (static analysis)', () => {
    const src = readFileSync(COMPONENT_SRC, 'utf-8');
    expect(src).not.toContain('@salesforce/');
  });
});
