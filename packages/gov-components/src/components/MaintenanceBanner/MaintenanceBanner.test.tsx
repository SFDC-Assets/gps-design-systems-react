/**
 * MaintenanceBanner — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-alert root, usa-alert--warning for upcoming, usa-alert--error for active
 *   [A11Y]   role="alert" on active; <time datetime> elements; dismiss button aria-label;
 *            keyboard dismiss; axe zero violations on both statuses
 *   [LWS]    No inline event handlers; no script injection
 *
 * Spec: docs/component-requirements/maintenance-banner.md
 *
 * HOW TO IMPLEMENT: Create MaintenanceBanner.tsx in this directory. The component renders
 * a structured maintenance notification with two modes: 'upcoming' (warning styling) and
 * 'active' (error styling). It composes NotificationBanner internally. It formats startTime
 * and endTime as locale-friendly strings inside <time datetime="ISO"> elements. Supports
 * dismissible mode with onDismiss callback. When systemName is omitted, substitute "This service".
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoUSWDSClass, assertNoInlineEventHandlers, assertNoScriptInjection } from '../../__tests__/setup/test-setup';
import { MaintenanceBanner } from './MaintenanceBanner';

const defaultProps = {
  status: 'upcoming' as const,
  startTime: '2025-06-16T15:00:00',
  endTime: '2025-06-16T17:00:00',
  timeZone: 'America/New_York',
};

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('MaintenanceBanner — USWDS class names', () => {
  test('root element has usa-alert class', () => {
    const { container } = render(<MaintenanceBanner {...defaultProps} />);
    assertUSWDSClass(container, 'usa-alert');
  });

  test('upcoming status applies usa-alert--warning', () => {
    const { container } = render(<MaintenanceBanner {...defaultProps} status="upcoming" />);
    assertUSWDSClass(container, 'usa-alert--warning');
  });

  test('active status applies usa-alert--error', () => {
    const { container } = render(<MaintenanceBanner {...defaultProps} status="active" />);
    assertUSWDSClass(container, 'usa-alert--error');
  });

  test('upcoming does not have usa-alert--error', () => {
    const { container } = render(<MaintenanceBanner {...defaultProps} status="upcoming" />);
    assertNoUSWDSClass(container, 'usa-alert--error');
  });

  test('active does not have usa-alert--warning', () => {
    const { container } = render(<MaintenanceBanner {...defaultProps} status="active" />);
    assertNoUSWDSClass(container, 'usa-alert--warning');
  });
});

// ─── Rendering ────────────────────────────────────────────────────────────

describe('MaintenanceBanner — Rendering', () => {
  test('upcoming renders systemName in message', () => {
    render(<MaintenanceBanner {...defaultProps} systemName="Benefits Portal" />);
    expect(screen.getByText(/Benefits Portal/)).toBeInTheDocument();
  });

  test('upcoming renders formatted start and end time', () => {
    render(<MaintenanceBanner {...defaultProps} systemName="Benefits Portal" />);
    const timeElements = screen.getAllByText(/.+/i).filter(
      (el) => el.tagName.toLowerCase() === 'time'
    );
    expect(timeElements.length).toBeGreaterThanOrEqual(1);
  });

  test('active renders "currently undergoing maintenance" message', () => {
    render(<MaintenanceBanner {...defaultProps} status="active" systemName="Benefits Portal" />);
    expect(screen.getByText(/currently undergoing maintenance/i)).toBeInTheDocument();
  });

  test('no systemName substitutes "This service"', () => {
    render(<MaintenanceBanner {...defaultProps} status="active" />);
    expect(screen.getByText(/This service/i)).toBeInTheDocument();
  });

  test('custom message overrides auto-generated copy', () => {
    render(
      <MaintenanceBanner {...defaultProps} message="Portal down for migration." />
    );
    expect(screen.getByText('Portal down for migration.')).toBeInTheDocument();
  });

  test('children renders below the message', () => {
    render(
      <MaintenanceBanner {...defaultProps} systemName="Portal">
        <a href="/status">Check status page</a>
      </MaintenanceBanner>
    );
    expect(screen.getByRole('link', { name: /check status page/i })).toBeInTheDocument();
  });

  test('dismissible shows close button', () => {
    render(<MaintenanceBanner {...defaultProps} dismissible onDismiss={() => {}} />);
    expect(
      screen.getByRole('button', { name: /dismiss/i })
    ).toBeInTheDocument();
  });

  test('<time datetime> elements present with ISO 8601 values', () => {
    const { container } = render(<MaintenanceBanner {...defaultProps} />);
    const timeEls = container.querySelectorAll('time[datetime]');
    expect(timeEls.length).toBeGreaterThanOrEqual(1);
    timeEls.forEach((el) => {
      const dt = el.getAttribute('datetime');
      expect(dt).toBeTruthy();
      // Verify it parses as a valid date
      expect(new Date(dt!).toString()).not.toBe('Invalid Date');
    });
  });
});

// ─── Interactions ─────────────────────────────────────────────────────────

describe('MaintenanceBanner — Interactions', () => {
  test('dismiss button click fires onDismiss callback', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(<MaintenanceBanner {...defaultProps} dismissible onDismiss={onDismiss} />);
    const btn = screen.getByRole('button', { name: /dismiss/i });
    await user.click(btn);
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  test('banner unmounts after dismiss', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    const { container } = render(
      <MaintenanceBanner {...defaultProps} dismissible onDismiss={onDismiss} />
    );
    const btn = screen.getByRole('button', { name: /dismiss/i });
    await user.click(btn);
    // After dismissal, the alert should no longer be in DOM
    expect(container.querySelector('.usa-alert')).toBeNull();
  });

  test('keyboard: Enter on dismiss button fires onDismiss', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(<MaintenanceBanner {...defaultProps} dismissible onDismiss={onDismiss} />);
    const btn = screen.getByRole('button', { name: /dismiss/i });
    btn.focus();
    await user.keyboard('{Enter}');
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  test('keyboard: Space on dismiss button fires onDismiss', async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(<MaintenanceBanner {...defaultProps} dismissible onDismiss={onDismiss} />);
    const btn = screen.getByRole('button', { name: /dismiss/i });
    btn.focus();
    await user.keyboard(' ');
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});

// ─── Accessibility ────────────────────────────────────────────────────────

describe('MaintenanceBanner — Accessibility', () => {
  test('active status has role="alert"', () => {
    render(<MaintenanceBanner {...defaultProps} status="active" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  test('upcoming status does not use role="alert"', () => {
    render(<MaintenanceBanner {...defaultProps} status="upcoming" />);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  test('dismiss button has aria-label="Dismiss maintenance notification"', () => {
    render(<MaintenanceBanner {...defaultProps} dismissible onDismiss={() => {}} />);
    const btn = screen.getByRole('button', { name: /dismiss maintenance notification/i });
    expect(btn).toBeInTheDocument();
  });

  test('axe: zero violations on upcoming status', async () => {
    const { container } = render(
      <MaintenanceBanner {...defaultProps} status="upcoming" systemName="Portal" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations on active status', async () => {
    const { container } = render(
      <MaintenanceBanner {...defaultProps} status="active" systemName="Portal" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations on dismissible banner', async () => {
    const { container } = render(
      <MaintenanceBanner {...defaultProps} dismissible onDismiss={() => {}} systemName="Portal" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS Compliance ──────────────────────────────────────────────────────

describe('MaintenanceBanner — LWS compliance', () => {
  test('no inline event handlers in rendered HTML', () => {
    const { container } = render(<MaintenanceBanner {...defaultProps} dismissible onDismiss={() => {}} />);
    assertNoInlineEventHandlers(container);
  });

  test('no <script> elements in rendered output', () => {
    const { container } = render(<MaintenanceBanner {...defaultProps} />);
    assertNoScriptInjection(container);
  });
});

// ─── Edge Cases ──────────────────────────────────────────────────────────

describe('MaintenanceBanner — Edge cases', () => {
  test('invalid date strings do not crash the component', () => {
    expect(() => {
      render(
        <MaintenanceBanner
          status="upcoming"
          startTime="not-a-date"
          endTime="also-not-a-date"
        />
      );
    }).not.toThrow();
  });

  test('status change from upcoming to active re-renders with active styling', () => {
    const { container, rerender } = render(
      <MaintenanceBanner {...defaultProps} status="upcoming" />
    );
    assertUSWDSClass(container, 'usa-alert--warning');

    rerender(<MaintenanceBanner {...defaultProps} status="active" />);
    assertUSWDSClass(container, 'usa-alert--error');
    assertNoUSWDSClass(container, 'usa-alert--warning');
  });

  test('Date objects accepted for startTime and endTime', () => {
    const start = new Date('2025-06-16T15:00:00Z');
    const end = new Date('2025-06-16T17:00:00Z');
    expect(() => {
      render(<MaintenanceBanner status="upcoming" startTime={start as unknown as string} endTime={end as unknown as string} />);
    }).not.toThrow();
  });
});
