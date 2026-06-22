/**
 * Popover — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-popover, usa-popover__trigger, usa-popover__panel,
 *            usa-popover__heading, usa-popover__body
 *   [A11Y]   aria-expanded on trigger; aria-controls/aria-haspopup;
 *            role="region" when heading present; aria-label when no heading;
 *            focus management; Escape closes; WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/popover.md
 *
 * HOW TO IMPLEMENT: Create Popover.tsx in this directory. The component wraps
 * @radix-ui/react-popover + @floating-ui/react. Radix provides outside-click,
 * focus management, Escape key, and controlled/uncontrolled state. Apply USWDS
 * class names on top. Trigger gets aria-expanded and aria-controls. Panel gets
 * role="region" when heading is present, or aria-label when no heading.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/popover.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create Popover.tsx alongside this file. All tests below will fail.
 * 4. Implement the component. Tests are your acceptance criteria.
 * 5. All tests must pass AND `axe(container)` must report zero violations.
 * 6. Do NOT modify the test file to make tests pass — fix the implementation.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import {
  axe,
  assertUSWDSClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { Popover } from './Popover';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Popover — USWDS class names', () => {
  test('panel has usa-popover__panel class when open', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Popover trigger={<button>Open</button>}>
        <p>Panel content</p>
      </Popover>
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    assertUSWDSClass(container, 'usa-popover__panel');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('Popover — Rendering', () => {
  test('panel hidden when closed; trigger has aria-expanded="false"', () => {
    const { container } = render(
      <Popover trigger={<button>Info</button>}>
        <p>Details</p>
      </Popover>
    );
    const trigger = screen.getByRole('button', { name: 'Info' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('Details')).not.toBeVisible();
  });

  test('trigger click opens panel; aria-expanded="true"', async () => {
    const user = userEvent.setup();
    render(
      <Popover trigger={<button>Open</button>}>
        <p>Panel content</p>
      </Popover>
    );
    const trigger = screen.getByRole('button', { name: 'Open' });
    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Panel content')).toBeVisible();
  });
});

// ─── Behavior / Interactions ───────────────────────────────────────────────

describe('Popover — Interactions', () => {
  test('trigger has aria-haspopup and aria-controls pointing to panel id', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Popover trigger={<button>Open</button>} id="test-panel">
        <p>Content</p>
      </Popover>
    );
    const trigger = screen.getByRole('button', { name: 'Open' });
    expect(trigger).toHaveAttribute('aria-haspopup');
    await user.click(trigger);
    const controlsId = trigger.getAttribute('aria-controls');
    expect(controlsId).toBeTruthy();
    expect(container.querySelector(`#${controlsId}`)).not.toBeNull();
  });

  test('click outside fires onOpenChange(false)', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <div>
        <Popover
          trigger={<button>Open</button>}
          onOpenChange={onOpenChange}
        >
          <p>Panel</p>
        </Popover>
        <button>Outside</button>
      </div>
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    onOpenChange.mockClear();
    await user.click(screen.getByRole('button', { name: 'Outside' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  test('Escape fires onOpenChange(false)', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Popover trigger={<button>Open</button>} onOpenChange={onOpenChange}>
        <p>Panel</p>
      </Popover>
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    onOpenChange.mockClear();
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  test('focus moves to first focusable element in panel on open', async () => {
    const user = userEvent.setup();
    render(
      <Popover trigger={<button>Open</button>}>
        <a href="/link">First link</a>
        <button>Second button</button>
      </Popover>
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    // Focus should be on the first focusable element in the panel
    const firstLink = screen.getByRole('link', { name: 'First link' });
    expect(document.activeElement).toBe(firstLink);
  });

  test('focus returns to trigger on close', async () => {
    const user = userEvent.setup();
    render(
      <Popover trigger={<button>Open</button>}>
        <a href="/link">Link</a>
      </Popover>
    );
    const trigger = screen.getByRole('button', { name: 'Open' });
    await user.click(trigger);
    await user.keyboard('{Escape}');
    expect(document.activeElement).toBe(trigger);
  });

  test('controlled mode: onOpenChange called but panel only opens when consumer sets open=true', async () => {
    const user = userEvent.setup();

    function ControlledPopover() {
      const [open, setOpen] = useState(false);
      const onOpenChange = vi.fn((newOpen: boolean) => {
        // Consumer intentionally does NOT update state — panel should stay closed
      });
      return (
        <Popover
          trigger={<button>Open</button>}
          open={open}
          onOpenChange={onOpenChange}
        >
          <p>Controlled content</p>
        </Popover>
      );
    }

    render(<ControlledPopover />);
    await user.click(screen.getByRole('button', { name: 'Open' }));
    // Panel should NOT open because consumer did not update state
    expect(screen.queryByText('Controlled content')).not.toBeVisible();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('Popover — Accessibility', () => {
  test('panel has role="region" when heading present', async () => {
    const user = userEvent.setup();
    render(
      <Popover trigger={<button>Open</button>} heading="Help">
        <p>Help content</p>
      </Popover>
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    expect(screen.getByRole('region')).toBeInTheDocument();
  });

  test('panel has aria-label when no heading', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Popover trigger={<button>Open</button>}>
        <p>Content</p>
      </Popover>
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    const trigger = screen.getByRole('button', { name: 'Open' });
    const controlsId = trigger.getAttribute('aria-controls');
    const panel = container.querySelector(`#${controlsId}`);
    expect(panel).toHaveAttribute('aria-label');
  });

  test('axe: zero violations (open state)', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Popover trigger={<button>More info</button>} heading="Additional information">
        <p>Helpful details about this topic.</p>
      </Popover>
    );
    await user.click(screen.getByRole('button', { name: 'More info' }));
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('Popover — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Popover trigger={<button>Open</button>}>
        <p>Panel</p>
      </Popover>
    );
    await user.click(screen.getByRole('button', { name: 'Open' }));
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <Popover trigger={<button>Open</button>}>
        <p>Panel</p>
      </Popover>
    );
    assertNoScriptInjection(container);
  });

  // LWS-001 / React correctness: useEffect hooks that register window event
  // listeners MUST declare [open] in their dependency array. Without it, every
  // render re-registers the listener — a window.addEventListener leak that
  // accumulates handlers and causes duplicate event firings in LWS environments.
  //
  // This test verifies the behavioral consequence: after N unrelated re-renders
  // while the popover is open, pressing Escape must call onOpenChange exactly
  // once. Without [open] deps, each re-render stacks an additional listener and
  // a single Escape fires the handler N+1 times.
  test('Escape calls onOpenChange exactly once after unrelated re-renders (no listener leak)', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();

    // Wrapper that can force unrelated re-renders without changing `open` state.
    // The Re-render button is INSIDE the popover panel so clicking it does NOT
    // trigger the click-outside (mousedown) handler on the popover.
    function Wrapper() {
      const [count, setCount] = useState(0);
      return (
        <Popover
          trigger={<button>Open</button>}
          onOpenChange={onOpenChange}
        >
          <button onClick={() => setCount((n) => n + 1)}>Re-render</button>
          <span data-testid="count">{count}</span>
        </Popover>
      );
    }

    render(<Wrapper />);

    // Open the popover
    await user.click(screen.getByRole('button', { name: 'Open' }));
    onOpenChange.mockClear();

    // Trigger three unrelated re-renders while open — without [open] dep each
    // re-render stacks an additional keydown listener on window
    await user.click(screen.getByRole('button', { name: 'Re-render' }));
    await user.click(screen.getByRole('button', { name: 'Re-render' }));
    await user.click(screen.getByRole('button', { name: 'Re-render' }));
    onOpenChange.mockClear();

    // Press Escape — should call onOpenChange(false) exactly once
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
