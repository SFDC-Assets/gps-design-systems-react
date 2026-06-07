/**
 * ErrorSummary — Test Suite
 * [USWDS] usa-alert usa-alert--error wrapping usa-error-summary; usa-list for links
 * [A11Y]  role="alert" for immediate announcement; focusOnMount moves to heading;
 *         each link jumps to field by href="#id"; unique accessible link names
 * [LWS]   No inline handlers; no storage writes
 * Spec: docs/component-requirements/error-summary.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { ErrorSummary } from './ErrorSummary';

const errors = [
  { id: 'email', message: 'Enter an email address' },
  { id: 'dob', message: 'Enter a date of birth' },
];

describe('ErrorSummary — USWDS structure', () => {
  test('has usa-alert and usa-alert--error classes', () => {
    const { container } = render(<ErrorSummary errors={errors} />);
    assertUSWDSClass(container, 'usa-alert');
    assertUSWDSClass(container, 'usa-alert--error');
  });
  test('error list uses usa-list class', () => {
    const { container } = render(<ErrorSummary errors={errors} />);
    assertUSWDSClass(container, 'usa-list');
  });
});

describe('ErrorSummary — Rendering', () => {
  test('renders null when errors is empty', () => {
    const { container } = render(<ErrorSummary errors={[]} />);
    expect(container.firstChild).toBeNull();
  });
  test('default heading "There is a problem" visible', () => {
    render(<ErrorSummary errors={errors} />);
    expect(screen.getByText(/there is a problem/i)).toBeInTheDocument();
  });
  test('custom heading renders', () => {
    render(<ErrorSummary errors={errors} heading="Fix these issues" />);
    expect(screen.getByText('Fix these issues')).toBeInTheDocument();
  });
  test('each error message rendered as a link', () => {
    render(<ErrorSummary errors={errors} />);
    const links = screen.getAllByRole('link');
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveTextContent('Enter an email address');
    expect(links[1]).toHaveTextContent('Enter a date of birth');
  });
  test('each link href points to field id', () => {
    render(<ErrorSummary errors={errors} />);
    expect(screen.getByRole('link', { name: /email address/i })).toHaveAttribute('href', '#email');
    expect(screen.getByRole('link', { name: /date of birth/i })).toHaveAttribute('href', '#dob');
  });
  test('removes error from list when errors prop updated', () => {
    const { rerender } = render(<ErrorSummary errors={errors} />);
    rerender(<ErrorSummary errors={[errors[0]]} />);
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });
  test('renders null when all errors removed', () => {
    const { rerender, container } = render(<ErrorSummary errors={errors} />);
    rerender(<ErrorSummary errors={[]} />);
    expect(container.firstChild).toBeNull();
  });
});

describe('ErrorSummary — Interactions', () => {
  test('clicking error link focuses the target field', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <ErrorSummary errors={errors} />
        <input id="email" type="email" />
        <input id="dob" type="text" />
      </div>
    );
    await user.click(screen.getByRole('link', { name: /email address/i }));
    expect(document.activeElement?.id).toBe('email');
  });
});

describe('ErrorSummary — Accessibility', () => {
  test('role="alert" on root for immediate screen reader announcement', () => {
    render(<ErrorSummary errors={errors} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
  test('focusOnMount=true: heading receives focus on mount', () => {
    render(<ErrorSummary errors={errors} focusOnMount />);
    const heading = screen.getByRole('heading');
    expect(document.activeElement).toBe(heading);
  });
  test('focusOnMount=false: heading does not auto-focus', () => {
    render(<ErrorSummary errors={errors} focusOnMount={false} />);
    const heading = screen.getByRole('heading');
    expect(document.activeElement).not.toBe(heading);
  });
  test('axe: zero violations', async () => {
    const { container } = render(<ErrorSummary errors={errors} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ErrorSummary — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<ErrorSummary errors={errors} />);
    assertNoInlineEventHandlers(container);
  });
});

describe('ErrorSummary — Edge cases', () => {
  test('error with non-existent field id: link still renders; no crash', async () => {
    const user = userEvent.setup();
    render(<ErrorSummary errors={[{ id: 'nonexistent', message: 'Some error' }]} />);
    await user.click(screen.getByRole('link'));
    // No crash; link click does nothing visible but component stays
  });
});
