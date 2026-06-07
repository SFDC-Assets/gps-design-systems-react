/**
 * EventCalendar — Test Suite
 * [USWDS] usa-event-calendar, usa-event-calendar__list / __month-grid, usa-tag
 * [A11Y]  List view: <ul> with links; Month view: <table> with caption and headers;
 *         prev/next buttons; <time datetime>; empty state; loading skeleton
 * [LWS]   No inline handlers; no storage writes
 * Spec: docs/component-requirements/event-calendar.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { EventCalendar } from './EventCalendar';

const events = [
  { id: '1', title: 'Grant Deadline', date: '2025-06-30', href: '/events/1', type: 'Deadline' },
  { id: '2', title: 'Public Hearing', date: '2025-07-15', time: '10:00 AM' },
  { id: '3', title: 'Info Session', date: '2025-07-20' },
];

describe('EventCalendar — USWDS structure', () => {
  test('root has usa-event-calendar class', () => {
    const { container } = render(<EventCalendar events={events} view="list" />);
    assertUSWDSClass(container, 'usa-event-calendar');
  });
  test('list view has usa-event-calendar__list class', () => {
    const { container } = render(<EventCalendar events={events} view="list" />);
    assertUSWDSClass(container, 'usa-event-calendar__list');
  });
  test('event type uses usa-tag class', () => {
    const { container } = render(<EventCalendar events={events} view="list" />);
    assertUSWDSClass(container, 'usa-tag');
  });
});

describe('EventCalendar — Rendering', () => {
  test('list view: all event titles visible', () => {
    render(<EventCalendar events={events} view="list" />);
    expect(screen.getByText('Grant Deadline')).toBeInTheDocument();
    expect(screen.getByText('Public Hearing')).toBeInTheDocument();
  });
  test('event with href renders as link', () => {
    render(<EventCalendar events={events} view="list" />);
    expect(screen.getByRole('link', { name: /grant deadline/i })).toHaveAttribute('href', '/events/1');
  });
  test('event without href renders as non-interactive text', () => {
    render(<EventCalendar events={events} view="list" />);
    const infoSession = screen.getByText('Info Session');
    expect(infoSession.tagName.toLowerCase()).not.toBe('a');
  });
  test('dates render with <time datetime>', () => {
    const { container } = render(<EventCalendar events={events} view="list" />);
    expect(container.querySelector('time[datetime="2025-06-30"]')).not.toBeNull();
  });
  test('empty events shows empty message', () => {
    render(<EventCalendar events={[]} view="list" />);
    expect(screen.getByText(/no upcoming events/i)).toBeInTheDocument();
  });
  test('loading=true shows skeleton', () => {
    const { container } = render(<EventCalendar events={events} view="list" loading />);
    expect(container.querySelector('.usa-event-calendar__skeleton, [aria-busy="true"]')).not.toBeNull();
  });
  test('month view renders <table> structure', () => {
    const { container } = render(
      <EventCalendar events={events} view="month" initialDate="2025-06-01" />
    );
    expect(container.querySelector('table')).not.toBeNull();
    expect(container.querySelector('thead')).not.toBeNull();
  });
  test('month view header shows month/year', () => {
    render(<EventCalendar events={events} view="month" initialDate="2025-06-01" />);
    // Use getByRole to avoid ambiguity — heading is the visible <h2>
    expect(screen.getByRole('heading', { name: /june 2025/i })).toBeInTheDocument();
  });
});

describe('EventCalendar — Interactions', () => {
  test('onEventClick fires when event clicked', async () => {
    const user = userEvent.setup();
    const onEventClick = vi.fn();
    render(<EventCalendar events={[{ id: '2', title: 'Public Hearing', date: '2025-07-15' }]} view="list" onEventClick={onEventClick} />);
    await user.click(screen.getByText('Public Hearing'));
    expect(onEventClick).toHaveBeenCalledWith(expect.objectContaining({ id: '2' }));
  });
  test('month view: next month button fires onMonthChange', async () => {
    const user = userEvent.setup();
    const onMonthChange = vi.fn();
    render(<EventCalendar events={events} view="month" initialDate="2025-06-01" onMonthChange={onMonthChange} />);
    await user.click(screen.getByRole('button', { name: /next month/i }));
    expect(onMonthChange).toHaveBeenCalledWith(2025, 7);
  });
  test('month view: prev month button fires onMonthChange', async () => {
    const user = userEvent.setup();
    const onMonthChange = vi.fn();
    render(<EventCalendar events={events} view="month" initialDate="2025-06-01" onMonthChange={onMonthChange} />);
    await user.click(screen.getByRole('button', { name: /previous month/i }));
    expect(onMonthChange).toHaveBeenCalledWith(2025, 5);
  });
});

describe('EventCalendar — Accessibility', () => {
  test('month view table has caption', () => {
    const { container } = render(
      <EventCalendar events={events} view="month" initialDate="2025-06-01" />
    );
    expect(container.querySelector('caption')).not.toBeNull();
  });
  test('axe: zero violations (list view)', async () => {
    const { container } = render(<EventCalendar events={events} view="list" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('EventCalendar — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<EventCalendar events={events} view="list" />);
    assertNoInlineEventHandlers(container);
  });
});
