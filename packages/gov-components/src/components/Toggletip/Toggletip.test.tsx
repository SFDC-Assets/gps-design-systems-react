/**
 * Toggletip — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-toggletip, usa-toggletip__trigger, usa-toggletip__panel,
 *            usa-toggletip__live
 *   [A11Y]   role="status" or aria-live="polite" on live region; trigger aria-label;
 *            keyboard operability (Space/Enter/Escape); WCAG 2.1 AA (axe-core)
 *   [LWS]    LWS-001 no inline handlers; LWS-006 no script injection
 *
 * Spec: docs/component-requirements/toggletip.md
 *
 * HOW TO IMPLEMENT: Create Toggletip.tsx in this directory. The component renders
 * a button-triggered informational overlay with a live region for screen reader
 * announcements. Click toggles tip open/closed. Content goes into an
 * aria-live="polite" region. Escape hides the tip. Focus leave auto-hides after
 * a short delay. No focus trap — focus stays on trigger.
 *
 * ─── BEFORE YOU START ──────────────────────────────────────────────────────
 * 1. Read docs/component-requirements/toggletip.md completely.
 * 2. Run `npm test -- --watch` in packages/gov-components.
 * 3. Create Toggletip.tsx alongside this file. All tests below will fail.
 * 4. Implement the component. Tests are your acceptance criteria.
 * 5. All tests must pass AND `axe(container)` must report zero violations.
 * 6. Do NOT modify the test file to make tests pass — fix the implementation.
 * ────────────────────────────────────────────────────────────────────────────
 */

import { render, screen, act, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  axe,
  assertUSWDSClass,
  assertRootClass,
  assertNoInlineEventHandlers,
  assertNoScriptInjection,
  LWS_RULES,
} from '../../__tests__/setup/test-setup';
import { Toggletip } from './Toggletip';

// Ensure fake timers never leak between tests
afterEach(() => {
  vi.useRealTimers();
});

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('Toggletip — USWDS class names', () => {
  test('root element has usa-toggletip class', () => {
    const { container } = render(
      <Toggletip content="Helps determine eligibility" label="More about eligibility" />
    );
    assertRootClass(container, 'usa-toggletip');
  });

  test('trigger has usa-toggletip__trigger class', () => {
    const { container } = render(
      <Toggletip content="Info" label="More info" />
    );
    assertUSWDSClass(container, 'usa-toggletip__trigger');
  });

  test('panel has usa-toggletip__panel class when open', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Toggletip content="Tip content" label="More info" />
    );
    await user.click(screen.getByRole('button', { name: 'More info' }));
    assertUSWDSClass(container, 'usa-toggletip__panel');
  });
});

// ─── Rendering ─────────────────────────────────────────────────────────────

describe('Toggletip — Rendering', () => {
  test('trigger button present on load', () => {
    render(<Toggletip content="Info" label="More about this" />);
    expect(screen.getByRole('button', { name: 'More about this' })).toBeInTheDocument();
  });

  test('tip panel hidden on load', () => {
    render(<Toggletip content="Tip text" label="Info" />);
    // The panel uses the HTML hidden attribute — element is in DOM but hidden
    // Use { hidden: true } to query hidden elements
    const panel = screen.queryByText('Tip text', { exact: true, hidden: true });
    // Panel either doesn't exist yet OR exists but is not visible
    if (panel) {
      expect(panel).not.toBeVisible();
    } else {
      expect(panel).toBeNull();
    }
  });

  test('live region empty on load', () => {
    const { container } = render(
      <Toggletip content="Tip content" label="Info" />
    );
    const liveRegion = container.querySelector('[aria-live="polite"]');
    expect(liveRegion).not.toBeNull();
    expect(liveRegion!.textContent).toBe('');
  });
});

// ─── Behavior / Interactions ───────────────────────────────────────────────

describe('Toggletip — Interactions', () => {
  test('trigger click: tip panel visible; content in live region', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Toggletip content="Eligibility details" label="More info" />
    );
    await user.click(screen.getByRole('button', { name: 'More info' }));
    expect(screen.getByText('Eligibility details')).toBeVisible();
    const liveRegion = container.querySelector('[aria-live="polite"]');
    expect(liveRegion!.textContent).toContain('Eligibility details');
  });

  test('second click: tip hidden; live region cleared', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Toggletip content="Details" label="Info" />
    );
    const trigger = screen.getByRole('button', { name: 'Info' });
    await user.click(trigger); // open
    await user.click(trigger); // close
    // Panel is hidden (html hidden attr) — use { hidden: true } to query
    const panelEl = screen.queryByText('Details', { hidden: true });
    if (panelEl) expect(panelEl).not.toBeVisible();
    // Live region is cleared on close
    const liveRegion = container.querySelector('[aria-live="polite"]');
    expect(liveRegion!.textContent).toBe('');
  });

  test('Escape: tip hidden; focus stays on trigger', async () => {
    const user = userEvent.setup();
    render(<Toggletip content="Details" label="Info" />);
    const trigger = screen.getByRole('button', { name: 'Info' });
    await user.click(trigger);
    await user.keyboard('{Escape}');
    // Panel hidden after Escape — queryByText returns null (hidden attr excludes from default queries)
    const panelText = screen.queryByText('Details', { hidden: true });
    if (panelText) expect(panelText).not.toBeVisible();
    expect(document.activeElement).toBe(trigger);
  });

  test('focus leave: tip hides after short delay', async () => {
    vi.useFakeTimers();
    const user = userEvent.setup();
    render(
      <div>
        <Toggletip content="Details" label="Info" />
        <button>Other</button>
      </div>
    );
    const trigger = screen.getByRole('button', { name: 'Info' });
    // Open tip
    act(() => { fireEvent.click(trigger); });
    expect(screen.getByText('Details')).toBeInTheDocument();
    // Simulate blur (focus leaves the toggletip component)
    act(() => { fireEvent.blur(trigger, { relatedTarget: screen.getByRole('button', { name: 'Other' }) }); });
    // Advance past the hide delay
    act(() => { vi.advanceTimersByTime(300); });
    // After delay, panel is hidden — use { hidden: true } to find it
    const panelEl = screen.queryByText('Details', { hidden: true });
    if (panelEl) expect(panelEl).not.toBeVisible();
    vi.useRealTimers();
  });

  test('custom trigger element used when trigger prop provided', () => {
    render(
      <Toggletip
        content="Details"
        label="What is this?"
        trigger={<span>What is this?</span>}
      />
    );
    expect(screen.getByRole('button', { name: 'What is this?' })).toBeInTheDocument();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('Toggletip — Accessibility', () => {
  test('role="status" or aria-live="polite" on live region', () => {
    const { container } = render(
      <Toggletip content="Tip" label="Info" />
    );
    const liveRegion = container.querySelector('[role="status"], [aria-live="polite"]');
    expect(liveRegion).not.toBeNull();
  });

  test('trigger has aria-label from label prop', () => {
    render(<Toggletip content="Info" label="More information about SNAP benefits" />);
    const trigger = screen.getByRole('button');
    expect(trigger).toHaveAttribute('aria-label', 'More information about SNAP benefits');
  });

  test('axe: zero violations — closed state', async () => {
    const { container } = render(
      <Toggletip content="Eligibility information" label="More about eligibility" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — open state', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Toggletip content="Eligibility information" label="More about eligibility" />
    );
    await user.click(screen.getByRole('button', { name: 'More about eligibility' }));
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('Toggletip — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Toggletip content="Tip content" label="Info" />
    );
    await user.click(screen.getByRole('button', { name: 'Info' }));
    assertNoInlineEventHandlers(container);
  });

  test('LWS-006: no <script> elements in rendered output', () => {
    const { container } = render(
      <Toggletip content="Details" label="Info" />
    );
    assertNoScriptInjection(container);
  });
});

// ── [LWS-B1] relatedTarget in onBlur breaks under LWS proxy membrane ──────────
// Toggletip.tsx onBlur calls e.currentTarget.contains(e.relatedTarget as Node).
// Under LWS, e.relatedTarget is a namespace-scoped proxy. Passing a proxy to
// Node.contains() returns false even when focus moves to a child of currentTarget,
// causing scheduleHide to fire when focus stays inside the component.
// Fix: remove the contains() guard — always call scheduleHide on blur and rely on
// onFocus={cancelHide} to cancel it when focus returns within the component.

describe('Toggletip — [LWS-B1] blur handler must not use relatedTarget.contains()', () => {
  test('[LWS-B1A] blur with immediate re-focus cancels the hide timer (debounce pattern)', () => {
    vi.useFakeTimers();
    const { container } = render(<Toggletip content="Tip text" label="Info" />);
    const trigger = container.querySelector('.usa-toggletip__trigger') as HTMLElement;
    const root = container.querySelector('.usa-toggletip') as HTMLElement;

    // Open tip via click
    act(() => { fireEvent.click(trigger); });
    expect(screen.getByText('Tip text')).toBeVisible();

    // Blur fires (simulates LWS relatedTarget=null/wrong proxy)
    act(() => { fireEvent.blur(root); });
    // Focus immediately returns within the component — cancelHide must fire
    act(() => { fireEvent.focus(root); });
    // Advance well past the 150ms hide delay
    act(() => { vi.advanceTimersByTime(300); });

    // Tip must still be open — cancelHide cancelled the scheduleHide timer
    expect(screen.getByText('Tip text')).toBeVisible();
    vi.useRealTimers();
  });

  test('[LWS-B1B] blur without re-focus closes the tip after the hide delay', () => {
    vi.useFakeTimers();
    const { container } = render(<Toggletip content="Tip text" label="Info" />);
    const trigger = container.querySelector('.usa-toggletip__trigger') as HTMLElement;
    const root = container.querySelector('.usa-toggletip') as HTMLElement;

    act(() => { fireEvent.click(trigger); });
    expect(screen.getByText('Tip text')).toBeVisible();

    // Blur fires, no re-focus — hide timer should complete
    act(() => { fireEvent.blur(root); });
    act(() => { vi.advanceTimersByTime(300); });

    const panel = screen.queryByText('Tip text', { hidden: true });
    if (panel) expect(panel).not.toBeVisible();
    vi.useRealTimers();
  });
});
