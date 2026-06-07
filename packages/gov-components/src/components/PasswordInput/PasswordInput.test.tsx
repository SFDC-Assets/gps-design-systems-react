/**
 * PasswordInput — Test Suite
 *
 * Compliance domains tested:
 *   [USWDS]  usa-form-group, usa-label, usa-hint, usa-error-message, usa-input anatomy
 *   [A11Y]   Label association; hint/error via aria-describedby; toggle aria-label;
 *            aria-live announcement; keyboard operability; WCAG 2.1 AA
 *   [LWS]    No inline handlers; autocomplete attribute preserved; no storage writes
 *
 * Spec: docs/component-requirements/password-input.md
 *
 * HOW TO IMPLEMENT: Create PasswordInput.tsx in this directory. The component
 * wraps a standard text/password input in full USWDS form field anatomy with a
 * show/hide toggle button. The toggle must NOT submit the enclosing form.
 */

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { PasswordInput } from './PasswordInput';

// ─── USWDS Compliance ──────────────────────────────────────────────────────

describe('PasswordInput — USWDS anatomy', () => {
  test('root wrapper has usa-form-group class', () => {
    const { container } = render(<PasswordInput id="pwd" label="Password" name="password" />);
    assertUSWDSClass(container, 'usa-form-group');
  });

  test('label has usa-label class', () => {
    const { container } = render(<PasswordInput id="pwd" label="Password" name="password" />);
    assertUSWDSClass(container, 'usa-label');
  });

  test('hint has usa-hint class when provided', () => {
    const { container } = render(
      <PasswordInput id="pwd" label="Password" name="password" hint="Minimum 8 characters" />
    );
    assertUSWDSClass(container, 'usa-hint');
  });

  test('input has usa-input class', () => {
    const { container } = render(<PasswordInput id="pwd" label="Password" name="password" />);
    assertUSWDSClass(container, 'usa-input');
  });

  test('error state: usa-form-group--error on root wrapper', () => {
    const { container } = render(
      <PasswordInput id="pwd" label="Password" name="password" error="Too short" />
    );
    assertUSWDSClass(container, 'usa-form-group--error');
  });

  test('error state: usa-error-message on error element', () => {
    const { container } = render(
      <PasswordInput id="pwd" label="Password" name="password" error="Too short" />
    );
    assertUSWDSClass(container, 'usa-error-message');
  });

  test('error state: usa-input--error on input element', () => {
    const { container } = render(
      <PasswordInput id="pwd" label="Password" name="password" error="Too short" />
    );
    assertUSWDSClass(container, 'usa-input--error');
  });

  test('no error classes when error prop is absent', () => {
    const { container } = render(<PasswordInput id="pwd" label="Password" name="password" />);
    expect(container.querySelector('.usa-form-group--error')).toBeNull();
    expect(container.querySelector('.usa-error-message')).toBeNull();
    expect(container.querySelector('.usa-input--error')).toBeNull();
  });
});

// ─── Behavior ──────────────────────────────────────────────────────────────

describe('PasswordInput — Behavior', () => {
  test('input type is "password" by default (characters masked)', () => {
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
  });

  test('Show button visible on initial render', () => {
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    expect(screen.getByRole('button', { name: /show password/i })).toBeInTheDocument();
  });

  test('clicking Show changes input type to "text"', async () => {
    const user = userEvent.setup();
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    await user.click(screen.getByRole('button', { name: /show password/i }));
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'text');
  });

  test('after showing, button label changes to "Hide password"', async () => {
    const user = userEvent.setup();
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    await user.click(screen.getByRole('button', { name: /show password/i }));
    expect(screen.getByRole('button', { name: /hide password/i })).toBeInTheDocument();
  });

  test('clicking Hide returns input type to "password"', async () => {
    const user = userEvent.setup();
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    await user.click(screen.getByRole('button', { name: /show password/i }));
    await user.click(screen.getByRole('button', { name: /hide password/i }));
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
  });

  test('toggle button has type="button" — does not submit form', () => {
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    const toggleBtn = screen.getByRole('button', { name: /show password/i });
    expect(toggleBtn).toHaveAttribute('type', 'button');
  });

  test('toggle inside form does not submit the form on click', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <PasswordInput id="pwd" label="Password" name="password" />
      </form>
    );
    await user.click(screen.getByRole('button', { name: /show password/i }));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('onChange fires when user types', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<PasswordInput id="pwd" label="Password" name="password" onChange={onChange} />);
    await user.type(screen.getByLabelText('Password'), 'abc');
    expect(onChange).toHaveBeenCalled();
  });

  test('disabled: input and toggle both have disabled attribute', () => {
    render(<PasswordInput id="pwd" label="Password" name="password" disabled />);
    expect(screen.getByLabelText('Password')).toBeDisabled();
    expect(screen.getByRole('button', { name: /show password/i })).toBeDisabled();
  });

  test('autoComplete attribute is applied to input', () => {
    render(
      <PasswordInput id="pwd" label="Password" name="password" autoComplete="new-password" />
    );
    expect(screen.getByLabelText('Password')).toHaveAttribute('autocomplete', 'new-password');
  });

  test('required attribute applied when required=true', () => {
    render(<PasswordInput id="pwd" label="Password" name="password" required />);
    expect(screen.getByLabelText('Password')).toBeRequired();
  });
});

// ─── Accessibility ─────────────────────────────────────────────────────────

describe('PasswordInput — Accessibility', () => {
  test('label is associated with input via for/id', () => {
    render(<PasswordInput id="pwd-test" label="Your password" name="password" />);
    // getByLabelText proves the label is properly associated
    const input = screen.getByLabelText('Your password');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('id', 'pwd-test');
  });

  test('hint text is linked to input via aria-describedby', () => {
    render(
      <PasswordInput id="pwd" label="Password" name="password" hint="At least 8 characters" />
    );
    const input = screen.getByLabelText('Password');
    const describedBy = input.getAttribute('aria-describedby') ?? '';
    const hintEl = document.getElementById(describedBy.split(' ')[0]);
    expect(hintEl?.textContent).toContain('At least 8 characters');
  });

  test('error message is associated via aria-describedby and has role="alert"', () => {
    render(
      <PasswordInput id="pwd" label="Password" name="password" error="Must be 8+ characters" />
    );
    const errorEl = screen.getByRole('alert');
    expect(errorEl).toBeInTheDocument();
    expect(errorEl.textContent).toContain('Must be 8+ characters');
    const input = screen.getByLabelText('Password');
    expect(input.getAttribute('aria-describedby')).toContain(errorEl.id);
  });

  test('toggle button aria-label says "Show password" when masked', () => {
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    expect(screen.getByRole('button', { name: 'Show password' })).toBeInTheDocument();
  });

  test('toggle button aria-label says "Hide password" when revealed', async () => {
    const user = userEvent.setup();
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    await user.click(screen.getByRole('button', { name: 'Show password' }));
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeInTheDocument();
  });

  test('aria-live region announces state change when password revealed', async () => {
    const user = userEvent.setup();
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    // The component must have an aria-live="polite" region
    const liveRegion = document.querySelector('[aria-live="polite"]');
    expect(liveRegion).not.toBeNull();
    await user.click(screen.getByRole('button', { name: 'Show password' }));
    expect(liveRegion?.textContent).toMatch(/shown|visible/i);
  });

  test('focus remains on input when toggle is clicked (not on toggle)', async () => {
    const user = userEvent.setup();
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    const input = screen.getByLabelText('Password');
    input.focus();
    await user.click(screen.getByRole('button', { name: 'Show password' }));
    expect(document.activeElement).toBe(input);
  });

  test('axe: zero violations in default state', async () => {
    const { container } = render(<PasswordInput id="pwd" label="Password" name="password" />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations in error state', async () => {
    const { container } = render(
      <PasswordInput id="pwd" label="Password" name="password" error="Too short" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test('axe: zero violations when hint is present', async () => {
    const { container } = render(
      <PasswordInput id="pwd" label="Password" name="password" hint="Minimum 8 characters" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

// ─── LWS (Lightning Web Security) ─────────────────────────────────────────

describe('PasswordInput — LWS compliance', () => {
  test('LWS-001: no inline event handlers in rendered HTML', () => {
    const { container } = render(<PasswordInput id="pwd" label="Password" name="password" />);
    assertNoInlineEventHandlers(container);
  });

  test('LWS-004: component does not read or write document.cookie', () => {
    const cookieDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie');
    const cookieSpy = vi.fn();
    Object.defineProperty(document, 'cookie', { get: cookieSpy, configurable: true });
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    expect(cookieSpy).not.toHaveBeenCalled();
    if (cookieDescriptor) Object.defineProperty(document, 'cookie', cookieDescriptor);
  });

  test('LWS-005: component does not write to localStorage', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<PasswordInput id="pwd" label="Password" name="password" />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
