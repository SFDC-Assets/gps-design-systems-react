/**
 * PrefillNotice — Test Suite
 * [USWDS] usa-alert usa-alert--info usa-alert--slim usa-prefill-notice
 * [A11Y]  Not role="alert" (informational, not urgent); update link new-tab notice;
 *         info icon aria-hidden
 * [LWS]   No inline handlers; no storage writes
 * Spec: docs/component-requirements/prefill-notice.md
 */
import { render, screen } from '@testing-library/react';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { PrefillNotice } from './PrefillNotice';

describe('PrefillNotice — USWDS structure', () => {
  test('has usa-alert and usa-alert--info classes', () => {
    const { container } = render(<PrefillNotice sourceLabel="your VA.gov profile" />);
    assertUSWDSClass(container, 'usa-alert');
    assertUSWDSClass(container, 'usa-alert--info');
  });
  test('has usa-alert--slim class', () => {
    const { container } = render(<PrefillNotice sourceLabel="your account" />);
    assertUSWDSClass(container, 'usa-alert--slim');
  });
  test('has usa-prefill-notice class', () => {
    const { container } = render(<PrefillNotice sourceLabel="your account" />);
    assertUSWDSClass(container, 'usa-prefill-notice');
  });
});

describe('PrefillNotice — Rendering', () => {
  test('sourceLabel appears in message', () => {
    render(<PrefillNotice sourceLabel="your VA.gov profile" />);
    expect(screen.getByText(/your VA\.gov profile/i)).toBeInTheDocument();
  });
  test('fieldsLabel appended to message when provided', () => {
    render(<PrefillNotice sourceLabel="your account" fieldsLabel="your name and address" />);
    expect(screen.getByText(/your name and address/i)).toBeInTheDocument();
  });
  test('update link shown when updateHref provided', () => {
    render(<PrefillNotice sourceLabel="your profile" updateHref="/profile" />);
    expect(screen.getByRole('link', { name: /update.*profile/i })).toBeInTheDocument();
  });
  test('default update label uses sourceLabel', () => {
    render(<PrefillNotice sourceLabel="your Login.gov account" updateHref="/auth/profile" />);
    expect(screen.getByRole('link', { name: /update your login\.gov account/i })).toBeInTheDocument();
  });
  test('custom updateLabel used when provided', () => {
    render(<PrefillNotice sourceLabel="your profile" updateHref="/profile" updateLabel="Edit profile" />);
    expect(screen.getByRole('link', { name: /edit profile/i })).toBeInTheDocument();
  });
  test('note text rendered when provided', () => {
    render(<PrefillNotice sourceLabel="your profile" note="Changes here won't update your profile." />);
    expect(screen.getByText(/Changes here won't update/)).toBeInTheDocument();
  });
  test('no link when updateHref not provided', () => {
    render(<PrefillNotice sourceLabel="your profile" />);
    expect(screen.queryByRole('link')).toBeNull();
  });
});

describe('PrefillNotice — Accessibility', () => {
  test('not role="alert" — informational, not urgent', () => {
    render(<PrefillNotice sourceLabel="your profile" />);
    expect(screen.queryByRole('alert')).toBeNull();
  });
  test('external update link has new-tab notice in accessible name', () => {
    render(<PrefillNotice sourceLabel="your profile" updateHref="https://external.gov/profile" />);
    const link = screen.getByRole('link');
    const name = link.getAttribute('aria-label') ?? link.textContent ?? '';
    expect(name).toMatch(/new tab|opens in/i);
  });
  test('info icon has aria-hidden="true"', () => {
    const { container } = render(<PrefillNotice sourceLabel="your profile" />);
    container.querySelectorAll('.usa-icon, svg').forEach(icon => {
      expect(icon).toHaveAttribute('aria-hidden', 'true');
    });
  });
  test('axe: zero violations', async () => {
    const { container } = render(
      <PrefillNotice sourceLabel="your VA.gov profile" updateHref="/profile" note="Note text." />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('PrefillNotice — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<PrefillNotice sourceLabel="your profile" />);
    assertNoInlineEventHandlers(container);
  });
});
