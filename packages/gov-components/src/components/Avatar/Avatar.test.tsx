/**
 * Avatar — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-avatar, usa-avatar--sm, usa-avatar--lg, usa-avatar--square,
 *            usa-avatar__img, usa-avatar__initials, usa-avatar__online-indicator
 *   [A11Y]   img alt text; linked avatar aria-label; online indicator sr-only;
 *            decorative img alt="" when linked; WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/avatar.md
 *
 * HOW TO IMPLEMENT: Create Avatar.tsx in this directory. The component renders
 * a small visual identity marker — photo, initials fallback, or a combination.
 * When src is provided, renders <img>. When src fails (onError), falls back to
 * initials. Initials are extracted from name (first+last initial). Supports
 * linking (href wraps in <a>), online indicator dot, size/shape variants.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/avatar.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create Avatar.tsx alongside this file. All tests below will fail.
 * 4. Implement the component. Tests are your acceptance criteria.
 * 5. All tests must pass AND `axe(container)` must report zero violations.
 * 6. Do NOT modify the test file to make tests pass — fix the implementation.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { render, screen, fireEvent } from '@testing-library/react';
import {
  axe,
  assertUSWDSClass,
  assertNoUSWDSClass,
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { Avatar } from './Avatar';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Avatar — USWDS class names', () => {
  test('root element has usa-avatar class', () => {
    const { container } = render(<Avatar name="Jane Smith" />);
    assertUSWDSClass(container, 'usa-avatar');
  });

  test('size="sm" applies usa-avatar--sm modifier', () => {
    const { container } = render(<Avatar name="Jane Smith" size="sm" />);
    assertUSWDSClass(container, 'usa-avatar--sm');
  });

  test('size="lg" applies usa-avatar--lg modifier', () => {
    const { container } = render(<Avatar name="Jane Smith" size="lg" />);
    assertUSWDSClass(container, 'usa-avatar--lg');
  });

  test('shape="square" applies usa-avatar--square modifier', () => {
    const { container } = render(<Avatar name="Jane Smith" shape="square" />);
    assertUSWDSClass(container, 'usa-avatar--square');
  });

  test('default shape (circle) does not have --square modifier', () => {
    const { container } = render(<Avatar name="Jane Smith" />);
    assertNoUSWDSClass(container, 'usa-avatar--square');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('Avatar — Rendering', () => {
  test('src provided: <img alt="{name}"> renders', () => {
    render(<Avatar name="Jane Smith" src="/profile.jpg" />);
    const img = screen.getByRole('img', { name: 'Jane Smith' });
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', '/profile.jpg');
    expect(img).toHaveAttribute('alt', 'Jane Smith');
  });

  test('no src: "JS" initials for "Jane Smith"', () => {
    render(<Avatar name="Jane Smith" />);
    expect(screen.getByText('JS')).toBeInTheDocument();
  });

  test('single word name "Mateo": "M" initial', () => {
    render(<Avatar name="Mateo" />);
    expect(screen.getByText('M')).toBeInTheDocument();
  });

  test('three-word name "Mary Jo Smith": "MS" initials (first + last)', () => {
    render(<Avatar name="Mary Jo Smith" />);
    expect(screen.getByText('MS')).toBeInTheDocument();
  });

  test('image 404 (onError): initials fallback renders; no broken-image', () => {
    render(<Avatar name="Bob Jones" src="/broken.jpg" />);
    const img = screen.getByRole('img', { name: 'Bob Jones' });
    // Simulate image load error
    fireEvent.error(img);
    // After error, initials should render
    expect(screen.getByText('BJ')).toBeInTheDocument();
    // img should no longer be visible
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  test('href provided: avatar wrapped in <a> link', () => {
    render(<Avatar name="Jane Smith" href="/profile/123" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/profile/123');
  });

  test('online=true: green indicator dot visible', () => {
    const { container } = render(<Avatar name="Jane Smith" online />);
    const indicator = container.querySelector(
      '.usa-avatar__online-indicator, [data-testid="online-indicator"]'
    );
    expect(indicator).not.toBeNull();
  });

  test('online=true: sr-only text includes name and online status', () => {
    const { container } = render(<Avatar name="Jane Smith" online />);
    const srOnly = container.querySelector('.usa-sr-only, [class*="sr-only"]');
    expect(srOnly).not.toBeNull();
    expect(srOnly!.textContent).toMatch(/Jane Smith.*online/i);
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('Avatar — Accessibility', () => {
  test('standalone photo avatar: img has alt="{name}"', () => {
    render(<Avatar name="Jane Smith" src="/photo.jpg" />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('alt', 'Jane Smith');
  });

  test('linked avatar: img alt="" (decorative; link label provides accessible name)', () => {
    const { container } = render(<Avatar name="Jane Smith" src="/photo.jpg" href="/profile" />);
    // alt="" makes the img role="presentation" — query by element tag, not role
    const img = container.querySelector('img');
    expect(img).not.toBeNull();
    expect(img).toHaveAttribute('alt', '');
  });

  test('linked avatar: <a> has aria-label with name', () => {
    render(<Avatar name="Jane Smith" href="/profile" />);
    const link = screen.getByRole('link', { name: /Jane Smith/i });
    expect(link).toBeInTheDocument();
  });

  test('axe: zero violations — photo variant', async () => {
    const { container } = render(<Avatar name="Jane Smith" src="/photo.jpg" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — initials variant', async () => {
    const { container } = render(<Avatar name="Jane Smith" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — linked variant', async () => {
    const { container } = render(
      <Avatar name="Jane Smith" href="/profile/123" src="/photo.jpg" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('Avatar — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <Avatar name="Jane Smith" src="/photo.jpg" online href="/profile" />
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<Avatar name="Jane Smith" />);
    assertNoScriptInjection(container);
  });

  test('[LWS-003] image onError is a React prop, not an inline onerror= attribute', () => {
    const { container } = render(<Avatar name="Jane Smith" src="/photo.jpg" />);
    const img = container.querySelector('img');
    // In the rendered HTML, there must be no onerror= attribute string — React attaches
    // the handler via the JS event system, not as an HTML attribute (LWS membrane-safe)
    expect(img?.getAttribute('onerror')).toBeNull();
    assertNoInlineEventHandlers(container);
  });
});

// ─── Security (href sanitization) ─────────────────────────────────────────

describe('Avatar — href security (SEC-4)', () => {
  test('[SEC-4A] javascript: href is blocked — anchor renders href="#"', () => {
    const { container } = render(<Avatar name="Jane Smith" href="javascript:alert(1)" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('#');
  });

  test('[SEC-4A] mixed-case JaVaScRiPt: href bypass is blocked', () => {
    const { container } = render(<Avatar name="Jane Smith" href="JaVaScRiPt:alert(1)" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).not.toMatch(/javascript/i);
    expect(link?.getAttribute('href')).toBe('#');
  });

  test('[SEC-4B] data: URI href is blocked', () => {
    const { container } = render(<Avatar name="Jane Smith" href="data:text/html,<script>alert(1)</script>" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('#');
  });

  test('[SEC-4D] safe https:// href passes through unchanged', () => {
    const { container } = render(<Avatar name="Jane Smith" href="https://example.gov/profile" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('https://example.gov/profile');
  });

  test('[SEC-4D] relative /profile/123 href passes through unchanged', () => {
    const { container } = render(<Avatar name="Jane Smith" href="/profile/123" />);
    const link = container.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/profile/123');
  });
});

// ─── Additional QA / A11y (augmented) ─────────────────────────────────────

describe('Avatar — QA edge cases', () => {
  test('[QA-INIT] hyphenated "Mary-Jo" treated as one word — produces initial "M"', () => {
    render(<Avatar name="Mary-Jo" />);
    expect(screen.getByText('M')).toBeInTheDocument();
  });
});

describe('Avatar — A11y (augmented)', () => {
  test('[A11Y-OI] online indicator includes sr-only text so screen readers announce status', () => {
    const { container } = render(<Avatar name="Jane Smith" online />);
    const srOnly = container.querySelector('.usa-sr-only, [class*="sr-only"]');
    expect(srOnly).not.toBeNull();
    expect(srOnly!.textContent?.toLowerCase()).toMatch(/online/);
  });
});
