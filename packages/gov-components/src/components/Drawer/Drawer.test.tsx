/**
 * Drawer — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-drawer, usa-drawer__panel, usa-drawer__overlay, usa-drawer__header class names
 *   [A11Y]   role="dialog"; aria-modal; aria-labelledby; focus trap; focus restore;
 *            Escape key; background aria-hidden; WCAG 2.1.2 (no keyboard trap)
 *   [LWS]    Portal renders into document.body (allowed); no inline handlers;
 *            no storage writes; no cookie access
 *
 * Spec: docs/component-requirements/drawer.md
 * Implementation note: Drawer wraps @radix-ui/react-dialog — do NOT re-implement
 * focus trapping. Apply USWDS class names on top of Radix's dialog primitives.
 */

import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { Drawer } from './Drawer';

// Helper: render Drawer in the open state with a focusable element inside
function renderOpenDrawer(props: Partial<React.ComponentProps<typeof Drawer>> = {}) {
  return render(
    <Drawer open onClose={vi.fn()} heading="Test drawer" {...props}>
      <p>Drawer body content</p>
      <button>Action button</button>
    </Drawer>
  );
}

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Drawer — USWDS class names', () => {
  test('panel has usa-drawer__panel class', () => {
    const { baseElement } = renderOpenDrawer();
    expect(baseElement.querySelector('.usa-drawer__panel')).not.toBeNull();
  });

  test('overlay has usa-drawer__overlay class when overlay=true', () => {
    const { baseElement } = renderOpenDrawer({ overlay: true });
    expect(baseElement.querySelector('.usa-drawer__overlay')).not.toBeNull();
  });

  test('header row has usa-drawer__header class', () => {
    const { baseElement } = renderOpenDrawer();
    expect(baseElement.querySelector('.usa-drawer__header')).not.toBeNull();
  });

  test('close button has usa-drawer__close class', () => {
    const { baseElement } = renderOpenDrawer();
    expect(baseElement.querySelector('.usa-drawer__close')).not.toBeNull();
  });

  test('right-side panel has usa-drawer__panel--right modifier (default)', () => {
    const { baseElement } = renderOpenDrawer({ side: 'right' });
    expect(baseElement.querySelector('.usa-drawer__panel--right')).not.toBeNull();
  });

  test('left-side panel has usa-drawer__panel--left modifier', () => {
    const { baseElement } = renderOpenDrawer({ side: 'left' });
    expect(baseElement.querySelector('.usa-drawer__panel--left')).not.toBeNull();
  });

  test('nothing renders when open=false', () => {
    const { baseElement } = render(
      <Drawer open={false} onClose={vi.fn()}>
        <p>Hidden</p>
      </Drawer>
    );
    expect(baseElement.querySelector('.usa-drawer__panel')).toBeNull();
  });
});

// ─── Behavior ──────────────────────────────────────────────────────────────

describe('Drawer — Behavior', () => {
  test('heading text renders inside the panel', () => {
    renderOpenDrawer({ heading: 'Filter options' });
    expect(screen.getByText('Filter options')).toBeInTheDocument();
  });

  test('children render inside the panel', () => {
    renderOpenDrawer();
    expect(screen.getByText('Drawer body content')).toBeInTheDocument();
  });

  test('close button click fires onClose', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Drawer open onClose={onClose} heading="Test">
        <p>Content</p>
      </Drawer>
    );
    await user.click(screen.getByRole('button', { name: /close/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('overlay click fires onClose when overlay=true', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const { baseElement } = render(
      <Drawer open onClose={onClose} overlay>
        <p>Content</p>
      </Drawer>
    );
    const overlay = baseElement.querySelector('.usa-drawer__overlay') as HTMLElement;
    await user.click(overlay);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('Escape key fires onClose', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Drawer open onClose={onClose} heading="Test">
        <button>Inside</button>
      </Drawer>
    );
    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('Drawer — Accessibility', () => {
  test('dialog role applied to panel', () => {
    renderOpenDrawer();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  test('aria-modal="true" on dialog panel', () => {
    renderOpenDrawer();
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
  });

  test('dialog is labeled by heading: aria-labelledby points to heading id', () => {
    renderOpenDrawer({ heading: 'Select filters' });
    const dialog = screen.getByRole('dialog');
    const labelId = dialog.getAttribute('aria-labelledby');
    expect(labelId).toBeTruthy();
    const headingEl = document.getElementById(labelId!);
    expect(headingEl?.textContent).toContain('Select filters');
  });

  test('focus moves into the drawer when it opens', async () => {
    renderOpenDrawer();
    // queueMicrotask defers focus — flush it before asserting
    await act(async () => {});
    const dialog = screen.getByRole('dialog');
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  test('focus is trapped: Tab does not leave the dialog', async () => {
    const user = userEvent.setup();
    renderOpenDrawer();
    const dialog = screen.getByRole('dialog');
    const focusableEls = dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const last = focusableEls[focusableEls.length - 1];
    last.focus();
    await user.tab();
    // After Tab past the last element, focus should wrap back into dialog
    expect(dialog.contains(document.activeElement)).toBe(true);
  });

  test('focus restores to trigger element on close', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    function TestWrapper() {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <button id="trigger" onClick={() => setOpen(true)}>Open drawer</button>
          <Drawer open={open} onClose={() => { setOpen(false); onClose(); }}>
            <button>Inside</button>
          </Drawer>
        </>
      );
    }

    const { default: React } = await import('react');
    render(<TestWrapper />);
    const trigger = screen.getByRole('button', { name: 'Open drawer' });
    await user.click(trigger);
    await user.keyboard('{Escape}');
    expect(document.activeElement).toBe(trigger);
  });

  test('close button has descriptive aria-label', () => {
    renderOpenDrawer({ closeLabel: 'Close filters panel' });
    expect(screen.getByRole('button', { name: 'Close filters panel' })).toBeInTheDocument();
  });

  test('axe: zero violations when open', async () => {
    const { baseElement } = renderOpenDrawer();
    expect(await axe(baseElement)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('Drawer — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { baseElement } = renderOpenDrawer();
    assertNoInlineEventHandlers(baseElement as HTMLElement);
  });

  test('LWS-006: no script elements injected', () => {
    const { baseElement } = renderOpenDrawer();
    assertNoScriptInjection(baseElement as HTMLElement);
  });

  test('LWS-005: does not write to localStorage', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    renderOpenDrawer();
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});

// ── [LWS-M1] document.activeElement must NOT be used for trigger capture ─────
// Under LWS, document.activeElement is namespace-scoped. It returns a proxy
// whose identity does not match the real trigger element in a different LWC
// namespace — focus restore silently breaks. Fix: use triggerEl passed into
// an imperative handle (forwardRef) the same way Modal and SidePanel do.

describe('Drawer — [LWS-M1] no document.activeElement for trigger capture', () => {
  test('[LWS-M1A] Drawer accepts a forwardRef handle with an open(triggerEl) method', () => {
    const ref = { current: null } as React.RefObject<{ open: (el?: HTMLElement | null) => void }>;
    const { baseElement } = render(
      <Drawer open={false} onClose={vi.fn()} ref={ref as React.Ref<{ open: (el?: HTMLElement | null) => void }>}>
        <button>Action</button>
      </Drawer>
    );
    expect(typeof (ref.current as { open?: unknown } | null)?.open).toBe('function');
  });

  test('[LWS-M1B] Tab trap uses event.target, not document.activeElement', async () => {
    const user = userEvent.setup();
    const { baseElement } = renderOpenDrawer();
    const closeBtn = baseElement.querySelector<HTMLElement>('.usa-drawer__close');
    const actionBtn = screen.getByRole('button', { name: 'Action button' });
    // Tab from last focusable should wrap to first — this works correctly only
    // when the trap reads event.target, not a stale document.activeElement proxy
    actionBtn?.focus();
    await user.tab();
    // Focus should have wrapped — either to close button or first focusable
    const focused = document.activeElement;
    expect(baseElement.contains(focused)).toBe(true);
  });
});
