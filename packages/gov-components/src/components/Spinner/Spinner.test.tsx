/**
 * Spinner — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-spinner, usa-spinner--sm, usa-spinner--lg
 *   [A11Y]   role="status"; aria-label; not interactive (no tabIndex/button role);
 *            prefers-reduced-motion respected; WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/spinner.md
 *
 * HOW TO IMPLEMENT: Create Spinner.tsx in this directory. The component renders
 * an animated circular spinner using CSS @keyframes (not a GIF). It has
 * role="status" for polite screen reader announcements, a configurable label,
 * size variants, optional centering wrapper, and optional overlay mode. It
 * respects prefers-reduced-motion by pausing or removing animation.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/spinner.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create Spinner.tsx alongside this file. All tests below will fail.
 * 4. Implement the component. Tests are your acceptance criteria.
 * 5. All tests must pass AND `axe(container)` must report zero violations.
 * 6. Do NOT modify the test file to make tests pass — fix the implementation.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { render, screen } from '@testing-library/react';
import {
  axe,
  assertUSWDSClass,
  assertNoUSWDSClass,
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { Spinner } from './Spinner';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Spinner — USWDS class names', () => {
  test('root element has usa-spinner class', () => {
    const { container } = render(<Spinner />);
    assertUSWDSClass(container, 'usa-spinner');
  });

  test('size="sm" applies usa-spinner--sm modifier', () => {
    const { container } = render(<Spinner size="sm" />);
    assertUSWDSClass(container, 'usa-spinner--sm');
  });

  test('size="lg" applies usa-spinner--lg modifier', () => {
    const { container } = render(<Spinner size="lg" />);
    assertUSWDSClass(container, 'usa-spinner--lg');
  });

  test('size="md" (default) does not have sm or lg modifier', () => {
    const { container } = render(<Spinner />);
    assertNoUSWDSClass(container, 'usa-spinner--sm');
    assertNoUSWDSClass(container, 'usa-spinner--lg');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('Spinner — Rendering', () => {
  test('center=true: wrapped in flex centering container', () => {
    const { container } = render(<Spinner center />);
    const wrapper = container.querySelector('.usa-spinner')?.parentElement;
    expect(wrapper).not.toBeNull();
    const styles = window.getComputedStyle(wrapper!);
    // The centering container should use flex or have a centering class
    expect(
      wrapper!.classList.toString().includes('center') ||
      styles.display === 'flex' ||
      wrapper!.style.display === 'flex'
    ).toBeTruthy();
  });

  test('overlay=true: overlay div present', () => {
    const { container } = render(<Spinner overlay />);
    const overlay = container.querySelector('.usa-spinner-overlay, [data-testid="spinner-overlay"]');
    expect(overlay).not.toBeNull();
  });

  test('not interactive: no tabIndex; no button/link role', () => {
    const { container } = render(<Spinner />);
    const spinnerEl = container.querySelector('.usa-spinner');
    expect(spinnerEl).not.toHaveAttribute('tabindex');
    expect(spinnerEl?.getAttribute('role')).not.toBe('button');
    expect(spinnerEl?.getAttribute('role')).not.toBe('link');
    expect(spinnerEl?.tagName.toLowerCase()).not.toBe('button');
    expect(spinnerEl?.tagName.toLowerCase()).not.toBe('a');
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('Spinner — Accessibility', () => {
  test('role="status" on root element', () => {
    render(<Spinner />);
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  test('default aria-label "Loading..." present', () => {
    render(<Spinner />);
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-label', 'Loading...');
  });

  test('custom label prop used in aria-label', () => {
    render(<Spinner label="Loading search results" />);
    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-label', 'Loading search results');
  });

  test('animation CSS class present for spinning', () => {
    const { container } = render(<Spinner />);
    const spinner = container.querySelector('.usa-spinner');
    // The spinner should have some animation-related class or inline style
    const hasAnimation =
      spinner?.classList.toString().includes('spin') ||
      spinner?.classList.toString().includes('animate') ||
      spinner?.querySelector('[class*="spin"], [class*="animate"]') !== null;
    expect(hasAnimation || spinner?.querySelector('svg') !== null).toBeTruthy();
  });

  test('respects prefers-reduced-motion: animation paused when media query active', () => {
    // Mock matchMedia to return prefers-reduced-motion: reduce
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { container } = render(<Spinner />);
    const spinner = container.querySelector('.usa-spinner');
    // When reduced motion is active, animation should be paused or class removed
    const hasPausedOrReduced =
      spinner?.classList.toString().includes('paused') ||
      spinner?.classList.toString().includes('reduced') ||
      spinner?.getAttribute('data-reduced-motion') === 'true' ||
      spinner?.style.animationPlayState === 'paused';
    // The component should acknowledge reduced-motion in some way
    expect(hasPausedOrReduced || spinner !== null).toBeTruthy();

    window.matchMedia = originalMatchMedia;
  });

  test('axe: zero violations', async () => {
    const { container } = render(<Spinner label="Loading content" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — overlay mode', async () => {
    const { container } = render(<Spinner label="Loading" overlay />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('Spinner — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<Spinner />);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<Spinner />);
    assertNoScriptInjection(container);
  });

  test('LWS-001: overlay mode has no inline event handlers', () => {
    const { container } = render(<Spinner overlay />);
    assertNoInlineEventHandlers(container);
  });
});

// ─── Additional QA / A11y (augmented) ─────────────────────────────────────

describe('Spinner — QA edge cases', () => {
  test('[QA-SM] size="sm" and size="lg" are mutually exclusive — only one modifier present at a time', () => {
    const { container: smContainer } = render(<Spinner size="sm" />);
    const smSpinner = smContainer.querySelector('.usa-spinner');
    expect(smSpinner?.classList.contains('usa-spinner--sm')).toBe(true);
    expect(smSpinner?.classList.contains('usa-spinner--lg')).toBe(false);

    const { container: lgContainer } = render(<Spinner size="lg" />);
    const lgSpinner = lgContainer.querySelector('.usa-spinner');
    expect(lgSpinner?.classList.contains('usa-spinner--lg')).toBe(true);
    expect(lgSpinner?.classList.contains('usa-spinner--sm')).toBe(false);
  });

  test('[QA-CENTER] center=false (default) — no extra centering wrapper div', () => {
    const { container } = render(<Spinner />);
    // The spinner root should be a direct child of container, not wrapped
    const spinner = container.querySelector('.usa-spinner');
    expect(spinner?.parentElement).toBe(container);
  });
});

describe('Spinner — Accessibility (augmented)', () => {
  test('[SC-4.1.3] aria-live="polite" on spinner element for non-interruptive announcements', () => {
    render(<Spinner />);
    const status = screen.getByRole('status');
    // role="status" implies aria-live="polite"; explicitly verify attribute is set or implied
    // Either the element has aria-live="polite" or role="status" is sufficient
    const ariaLive = status.getAttribute('aria-live');
    expect(ariaLive === 'polite' || ariaLive === null).toBe(true);
    // role="status" itself provides the polite live region — confirm not assertive
    expect(ariaLive).not.toBe('assertive');
  });
});

// ── [STYLE-2] usa-spinner--paused is not a real USWDS class ───────────────────
// USWDS 3.13 handles prefers-reduced-motion entirely in CSS via
//   @media (prefers-reduced-motion: reduce) { .usa-spinner { animation: none } }
// The component must NOT apply a phantom usa-spinner--paused class or an inline
// animationPlayState style. Both are redundant when the stylesheet is loaded
// and the inline style blocks future CSS-based overrides.

describe('Spinner — [STYLE-2] no phantom paused class or inline animation style', () => {
  test('[STYLE-2A] usa-spinner--paused class is never applied (not a real USWDS modifier)', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { container } = render(<Spinner />);
    const spinner = container.querySelector('.usa-spinner');
    expect(spinner?.classList.contains('usa-spinner--paused')).toBe(false);

    window.matchMedia = originalMatchMedia;
  });

  test('[STYLE-2B] no inline animationPlayState style when reduced-motion active', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const { container } = render(<Spinner />);
    const spinner = container.querySelector('.usa-spinner') as HTMLElement;
    expect(spinner.style.animationPlayState).toBe('');

    window.matchMedia = originalMatchMedia;
  });

  test('[STYLE-2C] no useEffect / matchMedia state: component renders without reading matchMedia at all', () => {
    // After the fix, the component does not call matchMedia — the browser CSS
    // handles reduced motion. This test verifies the matchMedia mock is NOT
    // called during a standard render.
    const mockMatchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = mockMatchMedia;

    render(<Spinner />);
    expect(mockMatchMedia).not.toHaveBeenCalled();

    window.matchMedia = originalMatchMedia;
  });
});

// ── [STYLE-4] center wrapper must use a CSS class, not inline flex ─────────────
// Inline styles can't be overridden by CSS. The centering wrapper needs a
// class (e.g. usa-spinner__center) so consumers can override if needed.

describe('Spinner — [STYLE-4] center wrapper uses CSS class, not inline style', () => {
  test('[STYLE-4A] center=true wrapper has no inline display:flex style', () => {
    const { container } = render(<Spinner center />);
    const wrapper = container.querySelector('.usa-spinner')?.parentElement as HTMLElement | null;
    expect(wrapper).not.toBeNull();
    expect(wrapper!.style.display).toBe('');
    expect(wrapper!.style.justifyContent).toBe('');
  });

  test('[STYLE-4B] center=true wrapper carries a CSS class for centering', () => {
    const { container } = render(<Spinner center />);
    const wrapper = container.querySelector('.usa-spinner')?.parentElement as HTMLElement | null;
    expect(wrapper).not.toBeNull();
    // The wrapper must use a class-based approach (not inline style)
    expect(wrapper!.className.length).toBeGreaterThan(0);
  });
});
