/**
 * ConfirmationPanel — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-confirmation-panel, usa-confirmation-panel__heading,
 *            usa-confirmation-panel__reference, usa-confirmation-panel__reference-number,
 *            usa-confirmation-panel__body
 *   [A11Y]   role="region"; aria-labelledby pointing to heading; focus on mount;
 *            dl/dt/dd semantic structure for reference; WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/confirmation-panel.md
 *
 * HOW TO IMPLEMENT: Create ConfirmationPanel.tsx in this directory. The component
 * renders a post-submission success panel confirming transaction completion. It
 * displays a prominent heading, optional reference number in dl/dt/dd structure,
 * body content, optional action buttons, and an optional print button. Focus
 * moves to the panel heading on mount (tabIndex=-1). Non-dismissible terminal state.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/confirmation-panel.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create ConfirmationPanel.tsx alongside this file. All tests below will fail.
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
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { ConfirmationPanel } from './ConfirmationPanel';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('ConfirmationPanel — USWDS class names', () => {
  test('root element has usa-confirmation-panel class', () => {
    const { container } = render(
      <ConfirmationPanel heading="Application submitted" />
    );
    assertRootClass(container, 'usa-confirmation-panel');
  });

  test('heading has usa-confirmation-panel__heading class', () => {
    const { container } = render(
      <ConfirmationPanel heading="Application submitted" />
    );
    assertUSWDSClass(container, 'usa-confirmation-panel__heading');
  });

  test('reference section has usa-confirmation-panel__reference class when referenceNumber provided', () => {
    const { container } = render(
      <ConfirmationPanel heading="Submitted" referenceNumber="APP-123" />
    );
    assertUSWDSClass(container, 'usa-confirmation-panel__reference');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('ConfirmationPanel — Rendering', () => {
  test('heading renders prominently', () => {
    render(<ConfirmationPanel heading="Application submitted" />);
    expect(screen.getByText('Application submitted')).toBeInTheDocument();
  });

  test('referenceNumber + referenceLabel in dl/dt/dd structure', () => {
    const { container } = render(
      <ConfirmationPanel
        heading="Submitted"
        referenceNumber="CASE-456"
        referenceLabel="Your case number"
      />
    );
    const dl = container.querySelector('dl');
    expect(dl).not.toBeNull();
    const dt = container.querySelector('dt');
    expect(dt).not.toBeNull();
    expect(dt!.textContent).toBe('Your case number');
    const dd = container.querySelector('dd');
    expect(dd).not.toBeNull();
    expect(dd!.textContent).toBe('CASE-456');
  });

  test('default referenceLabel is "Your reference number" when only referenceNumber provided', () => {
    const { container } = render(
      <ConfirmationPanel heading="Done" referenceNumber="REF-789" />
    );
    const dt = container.querySelector('dt');
    expect(dt!.textContent).toBe('Your reference number');
  });

  test('no reference section when referenceNumber omitted', () => {
    const { container } = render(
      <ConfirmationPanel heading="Submitted" />
    );
    expect(container.querySelector('dl')).toBeNull();
    expect(container.querySelector('.usa-confirmation-panel__reference')).toBeNull();
  });

  test('body content renders below reference', () => {
    render(
      <ConfirmationPanel
        heading="Submitted"
        referenceNumber="REF-1"
        body="We will contact you within 5 business days."
      />
    );
    expect(screen.getByText('We will contact you within 5 business days.')).toBeInTheDocument();
  });

  test('actions rendered with correct labels', () => {
    render(
      <ConfirmationPanel
        heading="Submitted"
        actions={[
          { label: 'Return to home', href: '/' },
          { label: 'View status', onClick: () => {} },
        ]}
      />
    );
    expect(screen.getByText('Return to home')).toBeInTheDocument();
    expect(screen.getByText('View status')).toBeInTheDocument();
  });

  test('action with href renders as link', () => {
    render(
      <ConfirmationPanel
        heading="Submitted"
        actions={[{ label: 'Return to home', href: '/' }]}
      />
    );
    const link = screen.getByRole('link', { name: 'Return to home' });
    expect(link).toHaveAttribute('href', '/');
  });

  test('printable=true: "Print this page" button present', () => {
    render(<ConfirmationPanel heading="Submitted" printable />);
    expect(screen.getByRole('button', { name: /print this page/i })).toBeInTheDocument();
  });

  test('no dismiss button (terminal state)', () => {
    render(<ConfirmationPanel heading="Done" />);
    expect(screen.queryByRole('button', { name: /close/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /dismiss/i })).not.toBeInTheDocument();
  });
});

// ─── Behavior / Interactions ───────────────────────────────────────────────

describe('ConfirmationPanel — Interactions', () => {
  test('clicking action button with onClick fires callback', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <ConfirmationPanel
        heading="Submitted"
        actions={[{ label: 'View status', onClick }]}
      />
    );
    await user.click(screen.getByRole('button', { name: 'View status' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('printable=true: "Print this page" button fires window.print()', async () => {
    const user = userEvent.setup();
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});
    render(<ConfirmationPanel heading="Submitted" printable />);
    await user.click(screen.getByRole('button', { name: /print this page/i }));
    expect(printSpy).toHaveBeenCalledTimes(1);
    printSpy.mockRestore();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('ConfirmationPanel — Accessibility', () => {
  test('root has role="region" with aria-labelledby pointing to heading', () => {
    render(<ConfirmationPanel heading="Application submitted" />);
    const region = screen.getByRole('region');
    expect(region).toBeInTheDocument();
    const labelledBy = region.getAttribute('aria-labelledby');
    expect(labelledBy).toBeTruthy();
    const heading = document.getElementById(labelledBy!);
    expect(heading).not.toBeNull();
    expect(heading!.textContent).toBe('Application submitted');
  });

  test('focus moves to panel heading on mount (tabIndex=-1)', () => {
    render(<ConfirmationPanel heading="Submitted" />);
    const heading = screen.getByText('Submitted');
    expect(heading).toHaveAttribute('tabindex', '-1');
    expect(document.activeElement).toBe(heading);
  });

  // ── [A11Y-ROLE] SC 4.1.2(ii) — no redundant role="region" on <section> ─────
  // A <section> element with an accessible name (via aria-labelledby) already
  // has the implicit ARIA landmark role of "region". Adding explicit role="region"
  // is redundant. ARIA 1.2 §G.3.1 — redundant roles should be omitted.

  test('[A11Y-ROLE] root section does not have redundant explicit role="region"', () => {
    render(<ConfirmationPanel heading="Application submitted" />);
    const section = document.querySelector('.usa-confirmation-panel');
    expect(section).toBeInTheDocument();
    // <section aria-labelledby=...> already maps to role="region" implicitly
    expect(section!.getAttribute('role')).not.toBe('region');
  });

  test('axe: zero violations', async () => {
    const { container } = render(
      <ConfirmationPanel
        heading="Application submitted"
        referenceNumber="APP-2025-00123"
        referenceLabel="Your reference number"
        body="We will contact you within 5 business days."
        actions={[{ label: 'Return to home', href: '/' }]}
        printable
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('ConfirmationPanel — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <ConfirmationPanel
        heading="Done"
        actions={[{ label: 'Home', onClick: () => {} }]}
        printable
      />
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <ConfirmationPanel heading="Done" body="Thank you." />
    );
    assertNoScriptInjection(container);
  });
});
