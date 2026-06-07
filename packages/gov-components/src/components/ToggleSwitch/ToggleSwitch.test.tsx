/**
 * ToggleSwitch — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-toggle, usa-toggle__input, usa-toggle__label, usa-toggle__track
 *   [A11Y]   role="switch"; aria-checked; keyboard (Space toggles); label association;
 *            disabled state; WCAG 2.5.3 visible label matches accessible name
 *   [LWS]    No inline handlers; no localStorage writes (settings use React state);
 *            immediate-effect semantics don't require form submission
 *
 * Spec: docs/component-requirements/toggle-switch.md
 *
 * HOW TO IMPLEMENT: Create ToggleSwitch.tsx. Must use role="switch" and aria-checked
 * (not a checkbox). The component is controlled — it has no internal checked state.
 * Clicking or pressing Space fires onChange(newBooleanValue).
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { ToggleSwitch } from './ToggleSwitch';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('ToggleSwitch — USWDS structure', () => {
  test('root wrapper has usa-toggle class', () => {
    const { container } = render(
      <ToggleSwitch id="notif" label="Notifications" checked={false} onChange={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-toggle');
  });

  test('label element has usa-toggle__label class', () => {
    const { container } = render(
      <ToggleSwitch id="notif" label="Notifications" checked={false} onChange={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-toggle__label');
  });

  test('track element has usa-toggle__track class', () => {
    const { container } = render(
      <ToggleSwitch id="notif" label="Notifications" checked={false} onChange={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-toggle__track');
  });

  test('sm size modifier applied', () => {
    const { container } = render(
      <ToggleSwitch id="t" label="Small" checked={false} onChange={vi.fn()} size="sm" />
    );
    expect(container.querySelector('.usa-toggle--sm')).not.toBeNull();
  });
});

// ─── Behavior ──────────────────────────────────────────────────────────────

describe('ToggleSwitch — Behavior', () => {
  test('click fires onChange(true) when currently false', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ToggleSwitch id="t" label="Dark mode" checked={false} onChange={onChange} />);
    await user.click(screen.getByRole('switch', { name: 'Dark mode' }));
    expect(onChange).toHaveBeenCalledWith(true);
  });

  test('click fires onChange(false) when currently true', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ToggleSwitch id="t" label="Dark mode" checked={true} onChange={onChange} />);
    await user.click(screen.getByRole('switch', { name: 'Dark mode' }));
    expect(onChange).toHaveBeenCalledWith(false);
  });

  test('Space key fires onChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<ToggleSwitch id="t" label="Dark mode" checked={false} onChange={onChange} />);
    screen.getByRole('switch', { name: 'Dark mode' }).focus();
    await user.keyboard(' ');
    expect(onChange).toHaveBeenCalledWith(true);
  });

  test('disabled: click does not fire onChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <ToggleSwitch id="t" label="Dark mode" checked={false} onChange={onChange} disabled />
    );
    await user.click(screen.getByRole('switch', { name: 'Dark mode' }));
    expect(onChange).not.toHaveBeenCalled();
  });

  test('onChange fires immediately — does not require a submit button', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    // The component is NOT inside a form — change is immediate
    render(<ToggleSwitch id="t" label="Opt in" checked={false} onChange={onChange} />);
    await user.click(screen.getByRole('switch', { name: 'Opt in' }));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test('hint text renders below label when provided', () => {
    render(
      <ToggleSwitch
        id="t"
        label="Email updates"
        checked={false}
        onChange={vi.fn()}
        hint="Receive weekly digests"
      />
    );
    expect(screen.getByText('Receive weekly digests')).toBeInTheDocument();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('ToggleSwitch — Accessibility', () => {
  test('rendered with role="switch"', () => {
    render(<ToggleSwitch id="t" label="Notifications" checked={false} onChange={vi.fn()} />);
    expect(screen.getByRole('switch', { name: 'Notifications' })).toBeInTheDocument();
  });

  test('aria-checked="false" when unchecked', () => {
    render(<ToggleSwitch id="t" label="Notifications" checked={false} onChange={vi.fn()} />);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'false');
  });

  test('aria-checked="true" when checked', () => {
    render(<ToggleSwitch id="t" label="Notifications" checked={true} onChange={vi.fn()} />);
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true');
  });

  test('label text matches the switch accessible name (WCAG 2.5.3)', () => {
    render(<ToggleSwitch id="t" label="Email updates" checked={false} onChange={vi.fn()} />);
    const sw = screen.getByRole('switch', { name: 'Email updates' });
    expect(sw).toBeInTheDocument();
  });

  test('disabled: aria-disabled="true" set on switch', () => {
    render(
      <ToggleSwitch id="t" label="Dark mode" checked={false} onChange={vi.fn()} disabled />
    );
    expect(screen.getByRole('switch')).toHaveAttribute('aria-disabled', 'true');
  });

  test('label is associated with the toggle control', () => {
    const { container } = render(
      <ToggleSwitch id="toggle-abc" label="Dark mode" checked={false} onChange={vi.fn()} />
    );
    const label = container.querySelector('label');
    expect(label?.getAttribute('for') ?? label?.htmlFor).toBe('toggle-abc');
  });

  test('axe: zero violations — unchecked', async () => {
    const { container } = render(
      <ToggleSwitch id="t" label="Notifications" checked={false} onChange={vi.fn()} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — checked', async () => {
    const { container } = render(
      <ToggleSwitch id="t" label="Notifications" checked={true} onChange={vi.fn()} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations — disabled', async () => {
    const { container } = render(
      <ToggleSwitch id="t" label="Notifications" checked={false} onChange={vi.fn()} disabled />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('ToggleSwitch — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(
      <ToggleSwitch id="t" label="Dark mode" checked={false} onChange={vi.fn()} />
    );
    assertNoInlineEventHandlers(container);
  });

  test('LWS-005: does not write to localStorage (React state only)', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<ToggleSwitch id="t" label="Dark mode" checked={false} onChange={vi.fn()} />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
