/**
 * SaveInProgressNotice — Test Suite
 * [USWDS] usa-save-notice; usa-alert--success/error/saving slim variants
 * [A11Y]  aria-live="polite" for saved/saving; aria-live="assertive" for error;
 *         icons aria-hidden; <time datetime> for timestamp
 * [LWS]   No inline handlers; no localStorage (transient session state)
 * Spec: docs/component-requirements/save-in-progress.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { SaveInProgressNotice } from './SaveInProgress';

describe('SaveInProgressNotice — USWDS structure', () => {
  test('root has usa-save-notice class', () => {
    const { container } = render(<SaveInProgressNotice status="saving" />);
    assertUSWDSClass(container, 'usa-save-notice');
  });
  test('saved state has usa-save-notice--saved class', () => {
    const { container } = render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15T14:30:00" />);
    assertUSWDSClass(container, 'usa-save-notice--saved');
  });
  test('error state has usa-save-notice--error class', () => {
    const { container } = render(<SaveInProgressNotice status="error" />);
    assertUSWDSClass(container, 'usa-save-notice--error');
  });
});

describe('SaveInProgressNotice — Rendering', () => {
  test('saving state shows "Saving..." text', () => {
    render(<SaveInProgressNotice status="saving" />);
    expect(screen.getByText(/saving/i)).toBeInTheDocument();
  });
  test('saved state shows timestamp', () => {
    render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15T14:30:00" />);
    expect(screen.getByText(/june 15, 2025/i)).toBeInTheDocument();
  });
  test('saved state: timestamp in <time datetime>', () => {
    const { container } = render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15T14:30:00" />);
    expect(container.querySelector('time')).not.toBeNull();
  });
  test('referenceId shown when provided', () => {
    render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15" referenceId="APP-2025-00123" />);
    expect(screen.getByText(/APP-2025-00123/)).toBeInTheDocument();
  });
  test('expiresAt shows expiry notice when provided', () => {
    render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15" expiresAt="2025-07-16" />);
    expect(screen.getByText(/july 16, 2025/i)).toBeInTheDocument();
  });
  test('error state shows error message', () => {
    render(<SaveInProgressNotice status="error" />);
    expect(screen.getByText(/couldn't save|try again/i)).toBeInTheDocument();
  });
  test('"Finish this later" button shown when onFinishLater provided', () => {
    render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15" onFinishLater={vi.fn()} />);
    expect(screen.getByRole('button', { name: /finish.*later/i })).toBeInTheDocument();
  });
  test('no "Finish this later" button when onFinishLater not provided', () => {
    render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15" />);
    expect(screen.queryByRole('button', { name: /finish.*later/i })).toBeNull();
  });
});

describe('SaveInProgressNotice — Interactions', () => {
  test('"Finish this later" fires onFinishLater', async () => {
    const user = userEvent.setup();
    const onFinishLater = vi.fn();
    render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15" onFinishLater={onFinishLater} />);
    await user.click(screen.getByRole('button', { name: /finish.*later/i }));
    expect(onFinishLater).toHaveBeenCalledTimes(1);
  });
});

describe('SaveInProgressNotice — Accessibility', () => {
  test('saving/saved status: aria-live="polite"', () => {
    const { container } = render(<SaveInProgressNotice status="saving" />);
    const liveEl = container.querySelector('[aria-live]');
    expect(liveEl?.getAttribute('aria-live')).toBe('polite');
  });
  test('error status: aria-live="assertive"', () => {
    const { container } = render(<SaveInProgressNotice status="error" />);
    const liveEl = container.querySelector('[aria-live]');
    expect(liveEl?.getAttribute('aria-live')).toBe('assertive');
  });
  test('status icons have aria-hidden="true"', () => {
    const { container } = render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15" />);
    container.querySelectorAll('.usa-icon, svg').forEach(icon => {
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    });
  });
  test('axe: zero violations (saving)', async () => {
    const { container } = render(<SaveInProgressNotice status="saving" />);
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations (saved)', async () => {
    const { container } = render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15" />);
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations (error)', async () => {
    const { container } = render(<SaveInProgressNotice status="error" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('SaveInProgressNotice — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<SaveInProgressNotice status="saving" />);
    assertNoInlineEventHandlers(container);
  });
  test('LWS-005: no localStorage writes', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<SaveInProgressNotice status="saved" lastSavedAt="2025-06-15" />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
