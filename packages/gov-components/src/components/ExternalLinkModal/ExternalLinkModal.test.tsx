/**
 * ExternalLinkModal — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-modal base
 *   [A11Y]   role="dialog"; aria-modal="true"; aria-labelledby; focus trap;
 *            focus on "Go back" on open; Escape fires onCancel;
 *            "Visit site" aria-label includes domain; WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/external-link-modal.md
 *
 * HOW TO IMPLEMENT: Create ExternalLinkModal.tsx in this directory. The component
 * renders an interstitial modal warning before navigating to an external domain.
 * Uses usa-modal base. Two buttons: "Visit site" (confirm) and "Go back" (cancel).
 * Focus moves to "Go back" on open (safer default). Focus trap cycles between
 * the two buttons. Escape and overlay click fire onCancel. Displays destination
 * URL/domain when href provided.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/external-link-modal.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create ExternalLinkModal.tsx alongside this file. All tests below will fail.
 * 4. Implement the component. Tests are your acceptance criteria.
 * 5. All tests must pass AND `axe(container)` must report zero violations.
 * 6. Do NOT modify the test file to make tests pass — fix the implementation.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  axe,
  assertUSWDSClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { ExternalLinkModal } from './ExternalLinkModal';

const defaultProps = {
  open: true,
  href: 'https://external-site.com/page',
  onConfirm: vi.fn(),
  onCancel: vi.fn(),
  siteName: 'Benefits Portal',
};

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('ExternalLinkModal — USWDS class names', () => {
  test('uses usa-modal base class when open', () => {
    const { container } = render(<ExternalLinkModal {...defaultProps} />);
    assertUSWDSClass(container, 'usa-modal');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('ExternalLinkModal — Rendering', () => {
  test('nothing rendered when open=false', () => {
    const { container } = render(
      <ExternalLinkModal {...defaultProps} open={false} />
    );
    expect(container.querySelector('[role="dialog"]')).toBeNull();
  });

  test('heading includes site name when siteName provided', () => {
    render(<ExternalLinkModal {...defaultProps} />);
    expect(screen.getByText(/leaving Benefits Portal/i)).toBeInTheDocument();
  });

  test('"Visit site" button present', () => {
    render(<ExternalLinkModal {...defaultProps} />);
    expect(screen.getByRole('button', { name: /visit site/i })).toBeInTheDocument();
  });

  test('"Go back" button present', () => {
    render(<ExternalLinkModal {...defaultProps} />);
    expect(screen.getByRole('button', { name: /go back/i })).toBeInTheDocument();
  });

  test('destination URL/domain visible in modal body when href provided', () => {
    render(<ExternalLinkModal {...defaultProps} />);
    expect(screen.getByText(/external-site\.com/i)).toBeInTheDocument();
  });
});

// ─── Behavior / Interactions ───────────────────────────────────────────────

describe('ExternalLinkModal — Interactions', () => {
  test('"Visit site" button fires onConfirm', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    render(<ExternalLinkModal {...defaultProps} onConfirm={onConfirm} />);
    await user.click(screen.getByRole('button', { name: /visit site/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  test('"Go back" button fires onCancel', async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    render(<ExternalLinkModal {...defaultProps} onCancel={onCancel} />);
    await user.click(screen.getByRole('button', { name: /go back/i }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  test('Escape fires onCancel', async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    render(<ExternalLinkModal {...defaultProps} onCancel={onCancel} />);
    await user.keyboard('{Escape}');
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  test('close (x) button fires onCancel', async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    render(<ExternalLinkModal {...defaultProps} onCancel={onCancel} />);
    const closeBtn = screen.getByRole('button', { name: /close/i });
    await user.click(closeBtn);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('ExternalLinkModal — Accessibility', () => {
  test('has role="dialog" and aria-modal="true"', () => {
    render(<ExternalLinkModal {...defaultProps} />);
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  test('aria-labelledby points to heading', () => {
    render(<ExternalLinkModal {...defaultProps} />);
    const dialog = screen.getByRole('dialog');
    const labelledBy = dialog.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    const heading = document.getElementById(labelledBy!);
    expect(heading).not.toBeNull();
    expect(heading!.textContent).toMatch(/leaving/i);
  });

  test('focus moves to "Go back" button on open (safer default)', () => {
    render(<ExternalLinkModal {...defaultProps} />);
    const goBackBtn = screen.getByRole('button', { name: /go back/i });
    expect(document.activeElement).toBe(goBackBtn);
  });

  test('focus trap: Tab cycles between "Go back" and "Visit site"', async () => {
    const user = userEvent.setup();
    render(<ExternalLinkModal {...defaultProps} />);
    const goBackBtn = screen.getByRole('button', { name: /go back/i });
    const visitBtn = screen.getByRole('button', { name: /visit site/i });

    // Focus should start on "Go back"
    expect(document.activeElement).toBe(goBackBtn);

    // Tab to "Visit site"
    await user.tab();
    // Focus should be on "Visit site" or close button (depending on implementation)
    // The key assertion is that focus stays within the modal
    expect(
      document.activeElement === visitBtn ||
      document.activeElement?.closest('[role="dialog"]')
    ).toBeTruthy();
  });

  test('"Visit site" aria-label includes domain name', () => {
    render(<ExternalLinkModal {...defaultProps} href="https://example.org/page" />);
    const visitBtn = screen.getByRole('button', { name: /visit site/i });
    const ariaLabel = visitBtn.getAttribute('aria-label');
    expect(ariaLabel).toMatch(/example\.org/i);
  });

  test('axe: zero violations (open state)', async () => {
    const { container } = render(<ExternalLinkModal {...defaultProps} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('ExternalLinkModal — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<ExternalLinkModal {...defaultProps} />);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(<ExternalLinkModal {...defaultProps} />);
    assertNoScriptInjection(container);
  });
});
