/**
 * ContactTimeline — Test Suite
 * [USWDS] usa-contact-timeline, usa-contact-timeline__entry, __header, __detail
 * [A11Y]  <ol> ordered list; aria-expanded/controls on expand toggle; <time datetime>
 * [LWS]   No inline handlers; no storage writes
 * Spec: docs/component-requirements/contact-timeline.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { ContactTimeline } from './ContactTimeline';

const entries = [
  { id: '1', date: '2025-06-01', channel: 'phone' as const, summary: 'Called about benefits', detail: 'Agent resolved claim issue.' },
  { id: '2', date: '2025-05-15', channel: 'email' as const, summary: 'Email confirmation sent' },
  { id: '3', date: '2025-05-01', channel: 'inperson' as const, summary: 'Office visit', defaultOpen: true },
];

describe('ContactTimeline — USWDS structure', () => {
  test('root has usa-contact-timeline class', () => {
    const { container } = render(<ContactTimeline entries={entries} />);
    assertUSWDSClass(container, 'usa-contact-timeline');
  });
  test('each entry has usa-contact-timeline__entry class', () => {
    const { container } = render(<ContactTimeline entries={entries} />);
    expect(container.querySelectorAll('.usa-contact-timeline__entry')).toHaveLength(3);
  });
  test('header row has usa-contact-timeline__header class', () => {
    const { container } = render(<ContactTimeline entries={entries} />);
    assertUSWDSClass(container, 'usa-contact-timeline__header');
  });
});

describe('ContactTimeline — Rendering', () => {
  test('renders as <ol>', () => {
    const { container } = render(<ContactTimeline entries={entries} />);
    expect(container.querySelector('ol')).not.toBeNull();
  });
  test('all entry summaries visible', () => {
    render(<ContactTimeline entries={entries} />);
    expect(screen.getByText('Called about benefits')).toBeInTheDocument();
    expect(screen.getByText('Email confirmation sent')).toBeInTheDocument();
  });
  test('dates render with <time datetime>', () => {
    const { container } = render(<ContactTimeline entries={entries} />);
    expect(container.querySelector('time[datetime="2025-06-01"]')).not.toBeNull();
  });
  test('maxVisible limits initial display', () => {
    const { container } = render(<ContactTimeline entries={entries} maxVisible={2} />);
    expect(container.querySelectorAll('.usa-contact-timeline__entry')).toHaveLength(2);
    expect(screen.getByRole('button', { name: /show all/i })).toBeInTheDocument();
  });
  test('show all expands full list', async () => {
    const user = userEvent.setup();
    const { container } = render(<ContactTimeline entries={entries} maxVisible={2} />);
    await user.click(screen.getByRole('button', { name: /show all/i }));
    expect(container.querySelectorAll('.usa-contact-timeline__entry')).toHaveLength(3);
  });
  test('empty entries shows empty message', () => {
    render(<ContactTimeline entries={[]} />);
    expect(screen.getByText(/no contact history/i)).toBeInTheDocument();
  });
  test('defaultOpen entry is expanded on mount', () => {
    // Entry 1 (index 0) has detail content; add defaultOpen to test expansion on mount
    const entriesWithDefault = [
      { ...entries[0], defaultOpen: true },
      ...entries.slice(1),
    ];
    const { container } = render(<ContactTimeline entries={entriesWithDefault} />);
    const firstEntry = container.querySelectorAll('.usa-contact-timeline__entry')[0];
    const toggle = firstEntry.querySelector('button');
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
  });
});

describe('ContactTimeline — Interactions', () => {
  test('clicking toggle expands detail', async () => {
    const user = userEvent.setup();
    render(<ContactTimeline entries={entries} />);
    const toggles = screen.getAllByRole('button', { name: /show details/i });
    await user.click(toggles[0]);
    expect(screen.getByText('Agent resolved claim issue.')).toBeInTheDocument();
  });
  test('clicking toggle again collapses detail', async () => {
    const user = userEvent.setup();
    render(<ContactTimeline entries={entries} />);
    const toggle = screen.getAllByRole('button', { name: /show details/i })[0];
    await user.click(toggle);
    await user.click(screen.getByRole('button', { name: /hide details/i }));
    // Detail is hidden via HTML hidden attribute (still in DOM but not visible)
    expect(screen.queryByText('Agent resolved claim issue.')).not.toBeVisible();
  });
});

describe('ContactTimeline — Accessibility', () => {
  test('toggle has aria-expanded and aria-controls', () => {
    const { container } = render(<ContactTimeline entries={entries} />);
    const toggle = container.querySelector('.usa-contact-timeline__header button');
    expect(toggle).toHaveAttribute('aria-expanded');
    expect(toggle).toHaveAttribute('aria-controls');
  });
  test('channel icons have aria-hidden="true"', () => {
    const { container } = render(<ContactTimeline entries={entries} />);
    container.querySelectorAll('.usa-icon').forEach(icon => {
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    });
  });
  test('axe: zero violations', async () => {
    const { container } = render(<ContactTimeline entries={entries} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ContactTimeline — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<ContactTimeline entries={entries} />);
    assertNoInlineEventHandlers(container);
  });
});
