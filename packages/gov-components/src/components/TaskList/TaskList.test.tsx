/**
 * TaskList — Test Suite
 * [USWDS] usa-task-list, usa-task-list__item + status modifiers, usa-task-list__label
 * [A11Y]  <ol> ordered; not-started/in-progress tasks are links; locked = span;
 *         progress via aria-live="polite"; status tags include sr-only "Status:" prefix
 * [LWS]   No inline handlers; no storage writes; data-driven from backend
 * Spec: docs/component-requirements/task-list.md
 * NOTE: TaskList tracks unordered multi-session completion. Unlike StepProgressBar
 * (linear progress display) or ApplicationStatusTimeline (submitted record state),
 * TaskList is for tasks the user must do in any order over multiple sessions.
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { TaskList } from './TaskList';

const tasks = [
  { id: 'docs', label: 'Upload documents', status: 'completed' as const, href: '/upload' },
  { id: 'identity', label: 'Verify identity', status: 'in-progress' as const, href: '/verify' },
  { id: 'form', label: 'Fill application form', status: 'not-started' as const, href: '/form' },
  { id: 'submit', label: 'Submit application', status: 'cannot-start' as const, hint: 'Complete identity verification first' },
];

describe('TaskList — USWDS structure', () => {
  test('root has usa-task-list class', () => {
    const { container } = render(<TaskList tasks={tasks} />);
    assertUSWDSClass(container, 'usa-task-list');
  });
  test('each item has usa-task-list__item class', () => {
    const { container } = render(<TaskList tasks={tasks} />);
    expect(container.querySelectorAll('.usa-task-list__item')).toHaveLength(4);
  });
  test('completed item has status modifier', () => {
    const { container } = render(<TaskList tasks={tasks} />);
    expect(container.querySelector('.usa-task-list__item--completed')).not.toBeNull();
  });
  test('cannot-start item has status modifier', () => {
    const { container } = render(<TaskList tasks={tasks} />);
    expect(container.querySelector('.usa-task-list__item--cannot-start')).not.toBeNull();
  });
});

describe('TaskList — Rendering', () => {
  test('renders as <ol> (unordered checklist with meaningful sequence)', () => {
    const { container } = render(<TaskList tasks={tasks} />);
    expect(container.querySelector('ol')).not.toBeNull();
  });
  test('navigable tasks render as <a> links', () => {
    render(<TaskList tasks={tasks} />);
    expect(screen.getByRole('link', { name: /upload documents/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /verify identity/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /fill application form/i })).toBeInTheDocument();
  });
  test('cannot-start task has no link', () => {
    render(<TaskList tasks={tasks} />);
    const submitText = screen.getByText('Submit application');
    expect(submitText.tagName.toLowerCase()).not.toBe('a');
  });
  test('hint text visible for cannot-start task', () => {
    render(<TaskList tasks={tasks} />);
    expect(screen.getByText(/complete identity verification first/i)).toBeInTheDocument();
  });
  test('showProgress=true: "X of Y tasks completed" visible', () => {
    render(<TaskList tasks={tasks} showProgress />);
    expect(screen.getByText(/1 of 4 tasks completed/i)).toBeInTheDocument();
  });
  test('optional heading renders', () => {
    render(<TaskList tasks={tasks} heading="Application steps" />);
    expect(screen.getByText('Application steps')).toBeInTheDocument();
  });
});

describe('TaskList — Accessibility', () => {
  test('status tags include "Status:" sr-only prefix', () => {
    const { container } = render(<TaskList tasks={tasks} />);
    const srOnlyEls = container.querySelectorAll('.usa-sr-only');
    const hasStatusPrefix = Array.from(srOnlyEls).some(el => el.textContent?.match(/status:/i));
    expect(hasStatusPrefix).toBe(true);
  });
  test('progress summary has aria-live="polite"', () => {
    const { container } = render(<TaskList tasks={tasks} showProgress />);
    const liveEl = container.querySelector('[aria-live="polite"]');
    expect(liveEl).not.toBeNull();
  });
  test('cannot-start task has sr-only "locked" or "cannot start" text', () => {
    const { container } = render(<TaskList tasks={tasks} />);
    const cannotStart = container.querySelector('.usa-task-list__item--cannot-start');
    expect(cannotStart?.textContent).toMatch(/cannot start|locked/i);
  });
  test('axe: zero violations', async () => {
    const { container } = render(<TaskList tasks={tasks} />);
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations with showProgress', async () => {
    const { container } = render(<TaskList tasks={tasks} showProgress />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('TaskList — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<TaskList tasks={tasks} />);
    assertNoInlineEventHandlers(container);
  });
  test('LWS-005: no localStorage writes', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<TaskList tasks={tasks} />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
