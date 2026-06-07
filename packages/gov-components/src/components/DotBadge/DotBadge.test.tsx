/**
 * DotBadge / NumberBadge — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-dot-badge, usa-dot-badge--error, usa-dot-badge--warning,
 *            usa-number-badge
 *   [A11Y]   sr-only span with label text; visual element aria-hidden="true";
 *            WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/dot-badge.md
 *
 * HOW TO IMPLEMENT: Create DotBadge.tsx in this directory exporting both
 * `DotBadge` and `NumberBadge`. DotBadge is a presence indicator (small dot).
 * NumberBadge shows a count, capped at max (default 99) displaying "99+".
 * Both render as absolutely-positioned overlays (parent needs position:relative).
 * Both provide sr-only text for screen readers; the visual element is aria-hidden.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/dot-badge.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create DotBadge.tsx alongside this file. All tests below will fail.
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
import { DotBadge, NumberBadge } from './DotBadge';

// ─── DotBadge — USWDS Compliance ──────────────────────────────────────────

describe('DotBadge — USWDS class names', () => {
  test('root element has usa-dot-badge class', () => {
    const { container } = render(<DotBadge label="New activity" />);
    assertUSWDSClass(container, 'usa-dot-badge');
  });

  test('color="error" applies usa-dot-badge--error modifier', () => {
    const { container } = render(<DotBadge label="Error" color="error" />);
    assertUSWDSClass(container, 'usa-dot-badge--error');
  });

  test('color="warning" applies usa-dot-badge--warning modifier', () => {
    const { container } = render(<DotBadge label="Warning" color="warning" />);
    assertUSWDSClass(container, 'usa-dot-badge--warning');
  });

  test('default color does not have error or warning modifier', () => {
    const { container } = render(<DotBadge label="Default" />);
    assertNoUSWDSClass(container, 'usa-dot-badge--error');
    assertNoUSWDSClass(container, 'usa-dot-badge--warning');
  });
});

// ─── DotBadge — Rendering ──────────────────────────────────────────────────

describe('DotBadge — Rendering', () => {
  test('renders when visible=true (default)', () => {
    const { container } = render(<DotBadge label="New activity" />);
    expect(container.querySelector('.usa-dot-badge')).not.toBeNull();
  });

  test('renders null when visible=false', () => {
    const { container } = render(<DotBadge visible={false} label="New activity" />);
    expect(container.querySelector('.usa-dot-badge')).toBeNull();
    expect(container.firstElementChild).toBeNull();
  });
});

// ─── DotBadge — Accessibility ──────────────────────────────────────────────

describe('DotBadge — Accessibility', () => {
  test('sr-only span contains label text', () => {
    const { container } = render(<DotBadge label="New messages available" />);
    const srOnly = container.querySelector('.usa-sr-only, [class*="sr-only"]');
    expect(srOnly).not.toBeNull();
    expect(srOnly!.textContent).toBe('New messages available');
  });

  test('visual dot has aria-hidden="true"', () => {
    const { container } = render(<DotBadge label="Activity" />);
    // The visual dot element (not the sr-only span) should be aria-hidden
    const dotElements = container.querySelectorAll('[aria-hidden="true"]');
    expect(dotElements.length).toBeGreaterThanOrEqual(1);
  });

  test('axe: zero violations', async () => {
    const { container } = render(
      <div style={{ position: 'relative' }}>
        <DotBadge label="New notifications" />
      </div>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── NumberBadge — USWDS Compliance ────────────────────────────────────────

describe('NumberBadge — USWDS class names', () => {
  test('root element has usa-number-badge class', () => {
    const { container } = render(<NumberBadge count={5} label="5 unread" />);
    assertUSWDSClass(container, 'usa-number-badge');
  });
});

// ─── NumberBadge — Rendering ───────────────────────────────────────────────

describe('NumberBadge — Rendering', () => {
  test('renders count value visibly', () => {
    render(<NumberBadge count={5} label="5 unread" />);
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  test('renders "99+" when count=150, max=99 (default)', () => {
    render(<NumberBadge count={150} label="over 99 unread" />);
    expect(screen.getByText('99+')).toBeInTheDocument();
  });

  test('renders custom max+ when count exceeds custom max', () => {
    render(<NumberBadge count={20} max={10} label="over 10 unread" />);
    expect(screen.getByText('10+')).toBeInTheDocument();
  });

  test('renders null when count=0', () => {
    const { container } = render(<NumberBadge count={0} label="no notifications" />);
    expect(container.querySelector('.usa-number-badge')).toBeNull();
    expect(container.firstElementChild).toBeNull();
  });

  test('renders exact count when below max', () => {
    render(<NumberBadge count={42} label="42 unread" />);
    expect(screen.getByText('42')).toBeInTheDocument();
  });
});

// ─── NumberBadge — Accessibility ───────────────────────────────────────────

describe('NumberBadge — Accessibility', () => {
  test('sr-only span contains label text', () => {
    const { container } = render(<NumberBadge count={3} label="3 unread messages" />);
    const srOnly = container.querySelector('.usa-sr-only, [class*="sr-only"]');
    expect(srOnly).not.toBeNull();
    expect(srOnly!.textContent).toBe('3 unread messages');
  });

  test('number display has aria-hidden="true"', () => {
    const { container } = render(<NumberBadge count={7} label="7 notifications" />);
    // The visible number element should be aria-hidden
    const ariaHidden = container.querySelectorAll('[aria-hidden="true"]');
    expect(ariaHidden.length).toBeGreaterThanOrEqual(1);
    // Confirm the aria-hidden element contains the number
    const found = Array.from(ariaHidden).some((el) => el.textContent?.includes('7'));
    expect(found).toBe(true);
  });

  test('axe: zero violations', async () => {
    const { container } = render(
      <div style={{ position: 'relative' }}>
        <NumberBadge count={12} label="12 unread messages" />
      </div>
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── Both — Positioning ────────────────────────────────────────────────────

// ── Positioning contract ──────────────────────────────────────────────────
// Badges overlay their parent, so they must be absolutely positioned.
// The position:absolute rule belongs in the CSS (usa-dot-badge / usa-number-badge),
// NOT as an inline style. jsdom cannot evaluate CSS-file rules via getComputedStyle,
// so we assert the USWDS class is present (which carries the rule in the stylesheet)
// rather than probing the computed style directly.

describe('DotBadge & NumberBadge — Positioning', () => {
  test('DotBadge carries the USWDS class that provides absolute positioning', () => {
    const { container } = render(
      <div style={{ position: 'relative' }}>
        <DotBadge label="New" />
      </div>
    );
    expect(container.querySelector('.usa-dot-badge')).not.toBeNull();
  });

  test('NumberBadge carries the USWDS class that provides absolute positioning', () => {
    const { container } = render(
      <div style={{ position: 'relative' }}>
        <NumberBadge count={3} label="3 unread" />
      </div>
    );
    expect(container.querySelector('.usa-number-badge')).not.toBeNull();
  });
});

// ── [STYLE-5] position:absolute must be in CSS, not inline style ──────────────
// Inline styles block CSS override. The existing positioning tests confirm the
// element IS absolutely positioned, but they accept either inline OR computed
// style — making the test pass whether the position comes from CSS or inline.
// These tests tighten that: inline style must be absent; the CSS class is the
// sole source of the position rule.

describe('DotBadge & NumberBadge — [STYLE-5] no inline position style', () => {
  test('[STYLE-5A] DotBadge has no inline position style', () => {
    const { container } = render(<DotBadge label="New activity" />);
    const badge = container.querySelector('.usa-dot-badge') as HTMLElement | null;
    expect(badge).not.toBeNull();
    expect(badge!.style.position).toBe('');
  });

  test('[STYLE-5B] NumberBadge has no inline position style', () => {
    const { container } = render(<NumberBadge count={5} label="5 unread" />);
    const badge = container.querySelector('.usa-number-badge') as HTMLElement | null;
    expect(badge).not.toBeNull();
    expect(badge!.style.position).toBe('');
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('DotBadge & NumberBadge — LWS compliance', () => {
  test('LWS-001: DotBadge no inline event handlers', () => {
    const { container } = render(<DotBadge label="New" />);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-001: NumberBadge no inline event handlers', () => {
    const { container } = render(<NumberBadge count={5} label="5 unread" />);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in DotBadge output', () => {
    const { container } = render(<DotBadge label="Activity" />);
    assertNoScriptInjection(container);
  });

  test('LWS-006: no <script> elements in NumberBadge output', () => {
    const { container } = render(<NumberBadge count={3} label="3 items" />);
    assertNoScriptInjection(container);
  });
});
