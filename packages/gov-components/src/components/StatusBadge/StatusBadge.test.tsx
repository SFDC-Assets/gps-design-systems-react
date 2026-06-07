/**
 * StatusBadge — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  Correct usa-tag class names and modifier mapping per design tokens
 *   [A11Y]   Visually-hidden "Status:" prefix; non-interactive; color not sole differentiator
 *   [LWS]    No inline handlers; no script injection; safe for Experience Cloud sandbox
 *
 * Spec: docs/component-requirements/status-badge.md
 *
 * HOW TO IMPLEMENT: Create StatusBadge.tsx in this directory exporting a
 * component that accepts { status, size?, className? } and renders a <span>
 * with the correct usa-tag modifier class and a visually-hidden "Status: " prefix.
 * All tests below must pass before the component is considered complete.
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { StatusBadge } from './StatusBadge';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('StatusBadge — USWDS class mapping', () => {
  test('green group: Active maps to usa-tag--status-success', () => {
    const { container } = render(<StatusBadge status="Active" />);
    assertUSWDSClass(container, 'usa-tag');
    assertUSWDSClass(container, 'usa-tag--status-success');
  });

  test('green group: Approved, Completed, Verified, Enrolled, Certified all use success modifier', () => {
    for (const status of ['Approved', 'Completed', 'Verified', 'Enrolled', 'Certified'] as const) {
      const { container } = render(<StatusBadge status={status} />);
      assertUSWDSClass(container, 'usa-tag--status-success');
    }
  });

  test('yellow group: Pending maps to usa-tag--status-warning', () => {
    const { container } = render(<StatusBadge status="Pending" />);
    assertUSWDSClass(container, 'usa-tag--status-warning');
  });

  test('yellow group: In Review, Submitted, Processing, In Progress, Awaiting Review all use warning modifier', () => {
    for (const status of ['In Review', 'Submitted', 'Processing', 'In Progress', 'Awaiting Review'] as const) {
      const { container } = render(<StatusBadge status={status} />);
      assertUSWDSClass(container, 'usa-tag--status-warning');
    }
  });

  test('blue group: Referred, Scheduled, Assigned, Forwarded use info modifier', () => {
    for (const status of ['Referred', 'Scheduled', 'Assigned', 'Forwarded'] as const) {
      const { container } = render(<StatusBadge status={status} />);
      assertUSWDSClass(container, 'usa-tag--status-info');
    }
  });

  test('gray group: Closed, Expired, Withdrawn, Cancelled, Archived use inactive modifier', () => {
    for (const status of ['Closed', 'Expired', 'Withdrawn', 'Cancelled', 'Archived'] as const) {
      const { container } = render(<StatusBadge status={status} />);
      assertUSWDSClass(container, 'usa-tag--status-inactive');
    }
  });

  test('Draft uses usa-tag--status-draft (outline, no fill)', () => {
    const { container } = render(<StatusBadge status="Draft" />);
    assertUSWDSClass(container, 'usa-tag--status-draft');
  });

  test('red group: Denied, Not Selected, Rejected, Error, Suspended, Revoked use error modifier', () => {
    for (const status of ['Denied', 'Not Selected', 'Rejected', 'Error', 'Suspended', 'Revoked'] as const) {
      const { container } = render(<StatusBadge status={status} />);
      assertUSWDSClass(container, 'usa-tag--status-error');
    }
  });

  test('size sm applies a size modifier class', () => {
    const { container } = render(<StatusBadge status="Active" size="sm" />);
    // The component must apply a size-specific class — usa-tag--sm or similar
    const badge = container.querySelector('.usa-tag');
    expect(badge?.className).toMatch(/usa-tag--sm/);
  });

  test('size md (default) does not apply a size modifier', () => {
    const { container } = render(<StatusBadge status="Active" />);
    const badge = container.querySelector('.usa-tag');
    expect(badge?.className).not.toMatch(/usa-tag--sm/);
  });

  test('status text rendered directly as visible text', () => {
    render(<StatusBadge status="In Review" />);
    // The visible text must include the status string
    expect(screen.getByText(/In Review/)).toBeInTheDocument();
  });

  test('additional className prop is forwarded to root element', () => {
    const { container } = render(<StatusBadge status="Active" className="my-custom" />);
    const badge = container.querySelector('.usa-tag');
    expect(badge?.classList.contains('my-custom')).toBe(true);
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('StatusBadge — Accessibility', () => {
  test('screen reader prefix: renders visually-hidden "Status:" text before status value', () => {
    render(<StatusBadge status="Pending" />);
    // The accessible text must be "Status: Pending" — the sr-only span provides "Status: "
    // getByText with exact:false matches the full accessible string
    const badge = screen.getByText(/Status:/i);
    expect(badge).toBeInTheDocument();
    expect(badge.className).toMatch(/usa-sr-only/);
  });

  test('full accessible announcement is "Status: [value]" not just "[value]"', () => {
    const { container } = render(<StatusBadge status="Approved" />);
    const root = container.querySelector('.usa-tag');
    // The text content of the entire badge must include "Status:"
    expect(root?.textContent).toMatch(/Status:/);
    expect(root?.textContent).toMatch(/Approved/);
  });

  test('rendered as <span> (inline, non-interactive)', () => {
    const { container } = render(<StatusBadge status="Active" />);
    const badge = container.querySelector('.usa-tag');
    expect(badge?.tagName.toLowerCase()).toBe('span');
  });

  test('not focusable via Tab — no tabIndex and not a button or link', () => {
    const { container } = render(<StatusBadge status="Active" />);
    const badge = container.querySelector('.usa-tag') as HTMLElement;
    // A <span> without tabIndex is not in the tab order
    expect(badge.tabIndex).toBe(-1);
    expect(badge.tagName.toLowerCase()).not.toBe('button');
    expect(badge.tagName.toLowerCase()).not.toBe('a');
  });

  test('does not have role="button" or role="link"', () => {
    const { container } = render(<StatusBadge status="Active" />);
    const badge = container.querySelector('.usa-tag');
    const role = badge?.getAttribute('role');
    expect(role).not.toBe('button');
    expect(role).not.toBe('link');
  });

  test('axe: zero accessibility violations on all status groups', async () => {
    const statuses = ['Active', 'Pending', 'Referred', 'Closed', 'Draft', 'Denied'] as const;
    for (const status of statuses) {
      const { container } = render(<StatusBadge status={status} />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    }
  });

  test('status meaning conveyed by text, not color alone', () => {
    // The status string itself (e.g. "Denied") conveys the meaning — color is supplementary
    // Verify visible text matches the status prop exactly
    const { container } = render(<StatusBadge status="Denied" />);
    const badge = container.querySelector('.usa-tag');
    expect(badge?.textContent).toContain('Denied');
  });

  test('when nested inside an <a>, badge text is included in link accessible name', () => {
    render(
      <a href="/benefits/123">
        View benefit <StatusBadge status="In Review" />
      </a>
    );
    // The link's accessible name must include the badge's visible text
    const link = screen.getByRole('link');
    expect(link.textContent).toContain('In Review');
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('StatusBadge — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<StatusBadge status="Active" />);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> tags injected into rendered output', () => {
    const { container } = render(<StatusBadge status="Active" />);
    assertNoScriptInjection(container);
  });

  test('LWS-006: status prop is rendered as a plain text node (safe JSX interpolation)', () => {
    // React's JSX text interpolation escapes all string values as text content.
    // This test confirms the component does not bypass that safety by passing
    // an unusual value and asserting no unexpected elements appear in the DOM.
    const unusualValue = 'Status & Note (special)' as unknown as 'Active';
    const { container } = render(<StatusBadge status={unusualValue} />);
    assertNoScriptInjection(container);
    expect(container.textContent).toContain('Status');
    // Confirm no unexpected child element types were created from the prop value
    expect(container.querySelectorAll('b, em, strong')).toHaveLength(0);
  });
});

// ─── Edge Cases ────────────────────────────────────────────────────────────

describe('StatusBadge — edge cases', () => {
  test('unknown status string renders with default gray styling and logs console.warn', () => {
    const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(<StatusBadge status={'UnknownStatus' as any} />);
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('UnknownStatus'));
    // Falls back to inactive/default styling
    assertUSWDSClass(container, 'usa-tag--status-inactive');
    consoleSpy.mockRestore();
  });

  test('long status string "Awaiting Review" does not truncate', () => {
    render(<StatusBadge status="Awaiting Review" />);
    expect(screen.getByText(/Awaiting Review/)).toBeInTheDocument();
    // Badge width must expand — no overflow:hidden or text-overflow:ellipsis check here
    // (CSS is tested visually; this confirms text is not clipped in DOM)
  });
});

// ─── Exhaustive mapping regression (augmented) ───────────────────────────

describe('StatusBadge — exhaustive status-to-class mapping', () => {
  const EXPECTED_MAP: Array<[string, string]> = [
    ['Active', 'usa-tag--status-success'],
    ['Approved', 'usa-tag--status-success'],
    ['Completed', 'usa-tag--status-success'],
    ['Verified', 'usa-tag--status-success'],
    ['Enrolled', 'usa-tag--status-success'],
    ['Certified', 'usa-tag--status-success'],
    ['Pending', 'usa-tag--status-warning'],
    ['In Review', 'usa-tag--status-warning'],
    ['Submitted', 'usa-tag--status-warning'],
    ['Processing', 'usa-tag--status-warning'],
    ['In Progress', 'usa-tag--status-warning'],
    ['Awaiting Review', 'usa-tag--status-warning'],
    ['Referred', 'usa-tag--status-info'],
    ['Scheduled', 'usa-tag--status-info'],
    ['Assigned', 'usa-tag--status-info'],
    ['Forwarded', 'usa-tag--status-info'],
    ['Closed', 'usa-tag--status-inactive'],
    ['Expired', 'usa-tag--status-inactive'],
    ['Withdrawn', 'usa-tag--status-inactive'],
    ['Cancelled', 'usa-tag--status-inactive'],
    ['Archived', 'usa-tag--status-inactive'],
    ['Draft', 'usa-tag--status-draft'],
    ['Denied', 'usa-tag--status-error'],
    ['Not Selected', 'usa-tag--status-error'],
    ['Rejected', 'usa-tag--status-error'],
    ['Error', 'usa-tag--status-error'],
    ['Suspended', 'usa-tag--status-error'],
    ['Revoked', 'usa-tag--status-error'],
  ];

  test.each(EXPECTED_MAP)(
    '[QA-MAP] status "%s" maps to exactly class "%s"',
    (status, expectedClass) => {
      const consoleSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const { container } = render(<StatusBadge status={status as any} />);
      assertUSWDSClass(container, expectedClass);
      consoleSpy.mockRestore();
    }
  );
});

describe('StatusBadge — A11y (augmented)', () => {
  test('[SC-1.4.1] visually-hidden "Status:" prefix is present regardless of size variant', () => {
    // Color alone must never be the sole differentiator — sr-only text must appear in all sizes
    for (const size of [undefined, 'sm', 'md'] as const) {
      const { container } = render(<StatusBadge status="Active" size={size} />);
      const srOnly = container.querySelector('.usa-sr-only, [class*="sr-only"]');
      expect(srOnly, `sr-only text absent for size="${size ?? 'default'}"`).not.toBeNull();
      expect(srOnly!.textContent).toMatch(/Status:/i);
    }
  });

  test('[SC-1.4.1] badge is not focusable — plain <span> with no tabIndex', () => {
    render(<StatusBadge status="Active" />);
    // <span> elements have tabIndex=-1 (not in tab order) by default
    const badge = document.querySelector('.usa-tag') as HTMLElement;
    expect(badge.tabIndex).toBe(-1);
    expect(badge.tagName.toLowerCase()).toBe('span');
  });
});
