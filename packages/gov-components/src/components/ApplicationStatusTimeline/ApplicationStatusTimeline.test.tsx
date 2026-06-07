/**
 * ApplicationStatusTimeline — Test Suite
 * [USWDS] usa-timeline, usa-timeline__step + status modifiers
 * [A11Y]  <ol> with aria-current="step"; sr-only status text; <time datetime>
 * [LWS]   No inline handlers; display-only; no storage writes
 * Spec: docs/component-requirements/application-status-timeline.md
 * HOW TO IMPLEMENT: Render an <ol> of timeline steps. Each <li> shows a status
 * icon, label, optional date (<time>), and optional description. The step matching
 * currentStepId gets aria-current="step". Connector lines via CSS ::before.
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { ApplicationStatusTimeline } from './ApplicationStatusTimeline';

const steps = [
  { id: 'submitted', label: 'Submitted', status: 'completed' as const, date: '2025-05-01' },
  { id: 'review', label: 'Under Review', status: 'current' as const, date: '2025-05-10' },
  { id: 'decision', label: 'Decision', status: 'pending' as const },
];

describe('ApplicationStatusTimeline — USWDS structure', () => {
  test('root has usa-timeline class', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    assertUSWDSClass(container, 'usa-timeline');
  });
  test('each step has usa-timeline__step class', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    expect(container.querySelectorAll('.usa-timeline__step')).toHaveLength(3);
  });
  test('completed step has --completed modifier', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    expect(container.querySelector('.usa-timeline__step--completed')).not.toBeNull();
  });
  test('current step has --current modifier', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    expect(container.querySelector('.usa-timeline__step--current')).not.toBeNull();
  });
  test('pending step has --pending modifier', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    expect(container.querySelector('.usa-timeline__step--pending')).not.toBeNull();
  });
});

describe('ApplicationStatusTimeline — Rendering', () => {
  test('renders as <ol> (order is meaningful)', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    expect(container.querySelector('ol')).not.toBeNull();
  });
  test('all step labels visible', () => {
    render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    expect(screen.getByText('Submitted')).toBeInTheDocument();
    expect(screen.getByText('Under Review')).toBeInTheDocument();
    expect(screen.getByText('Decision')).toBeInTheDocument();
  });
  test('dates render inside <time datetime> elements', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    const times = container.querySelectorAll('time');
    expect(times.length).toBeGreaterThanOrEqual(2);
    const datetimeValues = Array.from(times).map(t => t.getAttribute('datetime'));
    expect(datetimeValues).toContain('2025-05-01');
    expect(datetimeValues).toContain('2025-05-10');
  });
  test('showDates=false hides date elements', () => {
    const { container } = render(
      <ApplicationStatusTimeline steps={steps} currentStepId="review" showDates={false} />
    );
    expect(container.querySelectorAll('time')).toHaveLength(0);
  });
  test('description text visible on current step', () => {
    const withDesc = [
      ...steps.slice(0, 1),
      { id: 'review', label: 'Under Review', status: 'current' as const, description: 'Processing takes 30 days' },
      steps[2],
    ];
    render(<ApplicationStatusTimeline steps={withDesc} currentStepId="review" />);
    expect(screen.getByText('Processing takes 30 days')).toBeInTheDocument();
  });
  test('horizontal orientation applies modifier', () => {
    const { container } = render(
      <ApplicationStatusTimeline steps={steps} currentStepId="review" orientation="horizontal" />
    );
    expect(container.querySelector('.usa-timeline--horizontal')).not.toBeNull();
  });
});

describe('ApplicationStatusTimeline — Accessibility', () => {
  test('current step has aria-current="step"', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    const currentLi = container.querySelector('[aria-current="step"]');
    expect(currentLi).not.toBeNull();
    expect(currentLi?.textContent).toMatch(/Under Review/);
  });
  test('completed step contains sr-only "(completed)" text', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    const completedStep = container.querySelector('.usa-timeline__step--completed');
    expect(completedStep?.textContent).toMatch(/completed/i);
  });
  test('pending step contains sr-only "not yet started" text', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    const pendingStep = container.querySelector('.usa-timeline__step--pending');
    expect(pendingStep?.textContent).toMatch(/not yet started/i);
  });
  test('status icons have aria-hidden="true"', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    const icons = container.querySelectorAll('.usa-icon, [aria-hidden="true"]');
    icons.forEach(icon => expect(icon.getAttribute('aria-hidden')).toBe('true'));
  });
  test('currentStepId not found: no aria-current applied, console.warn fired', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="nonexistent" />);
    expect(container.querySelector('[aria-current]')).toBeNull();
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });
  test('axe: zero violations', async () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ApplicationStatusTimeline — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    assertNoInlineEventHandlers(container);
  });
  test('LWS-005: no localStorage writes (display-only component)', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<ApplicationStatusTimeline steps={steps} currentStepId="review" />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
