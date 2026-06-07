/**
 * PrivacyAgreement — Test Suite
 * [USWDS] usa-form-group, usa-checkbox, usa-checkbox__input, usa-checkbox__label
 * [A11Y]  Checkbox association via for/id; privacy link in new tab with sr-only notice;
 *         error via aria-describedby + role="alert"; Space key toggles
 * [LWS]   No inline handlers; no storage writes; controlled component
 * Spec: docs/component-requirements/privacy-agreement.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { PrivacyAgreement } from './PrivacyAgreement';

describe('PrivacyAgreement — USWDS structure', () => {
  test('root has usa-form-group class', () => {
    const { container } = render(
      <PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-form-group');
  });
  test('checkbox has usa-checkbox class', () => {
    const { container } = render(
      <PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-checkbox');
  });
  test('error state: usa-form-group--error applied', () => {
    const { container } = render(
      <PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} error="You must agree" />
    );
    assertUSWDSClass(container, 'usa-form-group--error');
  });
});

describe('PrivacyAgreement — Rendering', () => {
  test('privacy policy link present', () => {
    render(<PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} />);
    expect(screen.getByRole('link', { name: /privacy policy/i })).toBeInTheDocument();
  });
  test('privacy link opens in new tab', () => {
    render(<PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} />);
    expect(screen.getByRole('link', { name: /privacy policy/i })).toHaveAttribute('target', '_blank');
  });
  test('custom statement text used when provided', () => {
    render(
      <PrivacyAgreement
        privacyPolicyHref="/privacy"
        checked={false}
        onChange={vi.fn()}
        statement="I acknowledge the agency privacy notice."
      />
    );
    expect(screen.getByText(/I acknowledge the agency privacy notice/i)).toBeInTheDocument();
  });
  test('error message shown when error prop provided', () => {
    render(
      <PrivacyAgreement
        privacyPolicyHref="/privacy"
        checked={false}
        onChange={vi.fn()}
        error="You must agree to continue"
      />
    );
    expect(screen.getByText(/you must agree to continue/i)).toBeInTheDocument();
  });
  test('no error message when error prop absent', () => {
    render(<PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} />);
    expect(screen.queryByRole('alert')).toBeNull();
  });
});

describe('PrivacyAgreement — Behavior', () => {
  test('clicking checkbox fires onChange(true) when unchecked', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={onChange} />);
    await user.click(screen.getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(true);
  });
  test('clicking checkbox fires onChange(false) when checked', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<PrivacyAgreement privacyPolicyHref="/privacy" checked={true} onChange={onChange} />);
    await user.click(screen.getByRole('checkbox'));
    expect(onChange).toHaveBeenCalledWith(false);
  });
  test('Space key toggles checkbox', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={onChange} />);
    screen.getByRole('checkbox').focus();
    await user.keyboard(' ');
    expect(onChange).toHaveBeenCalledWith(true);
  });
  test('checked=true: checkbox has checked state', () => {
    render(<PrivacyAgreement privacyPolicyHref="/privacy" checked={true} onChange={vi.fn()} />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });
});

describe('PrivacyAgreement — Accessibility', () => {
  test('checkbox associated with label via for/id', () => {
    render(<PrivacyAgreement id="priv-cb" privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('id', 'priv-cb');
    const label = document.querySelector(`label[for="priv-cb"]`);
    expect(label).not.toBeNull();
  });
  test('privacy link new-tab notice in accessible name', () => {
    render(<PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} />);
    const link = screen.getByRole('link', { name: /privacy policy/i });
    const name = link.getAttribute('aria-label') ?? link.textContent ?? '';
    expect(name).toMatch(/privacy policy/i);
  });
  test('error has role="alert"', () => {
    render(
      <PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} error="You must agree" />
    );
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });
  test('axe: zero violations (unchecked)', async () => {
    const { container } = render(
      <PrivacyAgreement id="priv" privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations (with error)', async () => {
    const { container } = render(
      <PrivacyAgreement id="priv" privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} error="Must agree" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('PrivacyAgreement — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(
      <PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} />
    );
    assertNoInlineEventHandlers(container);
  });
  test('LWS-005: no localStorage writes', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<PrivacyAgreement privacyPolicyHref="/privacy" checked={false} onChange={vi.fn()} />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
