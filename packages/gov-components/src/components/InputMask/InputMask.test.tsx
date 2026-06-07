/**
 * InputMask — Test Suite
 * [USWDS] usa-form-group, usa-input usa-input--masked, usa-hint, usa-error-message
 * [A11Y]  label association; hint/error via aria-describedby; autocomplete attribute;
 *         onChange fires with both raw and formatted values
 * [LWS]   No inline handlers; no storage writes
 * Spec: docs/component-requirements/input-mask.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { InputMask } from './InputMask';

describe('InputMask — USWDS structure', () => {
  test('root has usa-form-group class', () => {
    const { container } = render(<InputMask id="phone" label="Phone number" name="phone" mask="phone" />);
    assertUSWDSClass(container, 'usa-form-group');
  });
  test('input has usa-input and usa-input--masked classes', () => {
    const { container } = render(<InputMask id="phone" label="Phone" name="phone" mask="phone" />);
    assertUSWDSClass(container, 'usa-input');
    assertUSWDSClass(container, 'usa-input--masked');
  });
  test('error state applies usa-form-group--error', () => {
    const { container } = render(
      <InputMask id="phone" label="Phone" name="phone" mask="phone" error="Invalid number" />
    );
    assertUSWDSClass(container, 'usa-form-group--error');
  });
});

describe('InputMask — Rendering', () => {
  test('label associated with input', () => {
    render(<InputMask id="phone-input" label="Phone number" name="phone" mask="phone" />);
    expect(screen.getByLabelText('Phone number')).toBeInTheDocument();
  });
  test('auto-hint generated from mask when hint not provided', () => {
    render(<InputMask id="phone" label="Phone" name="phone" mask="phone" />);
    const hint = document.querySelector('.usa-hint');
    expect(hint?.textContent).toMatch(/\(XXX\) XXX-XXXX|format/i);
  });
  test('custom hint overrides auto-hint', () => {
    render(<InputMask id="phone" label="Phone" name="phone" mask="phone" hint="US numbers only" />);
    expect(screen.getByText('US numbers only')).toBeInTheDocument();
  });
  test('error message renders when error provided', () => {
    render(<InputMask id="z" label="ZIP" name="zip" mask="zip" error="Enter 5-digit ZIP" />);
    expect(screen.getByText('Enter 5-digit ZIP')).toBeInTheDocument();
  });
});

describe('InputMask — Behavior', () => {
  test('phone mask: typing 10 digits formats as (XXX) XXX-XXXX', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<InputMask id="p" label="Phone" name="phone" mask="phone" onChange={onChange} />);
    await user.type(screen.getByLabelText('Phone'), '2025551234');
    expect(onChange).toHaveBeenLastCalledWith('2025551234', '(202) 555-1234');
  });
  test('non-digit keystrokes ignored for digit masks', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<InputMask id="z" label="ZIP" name="zip" mask="zip" onChange={onChange} />);
    await user.type(screen.getByLabelText('ZIP'), 'abc');
    const calls = onChange.mock.calls;
    if (calls.length > 0) {
      const [raw] = calls[calls.length - 1];
      expect(/^\d*$/.test(raw)).toBe(true);
    }
  });
  test('zip mask: 5 digits display as-is', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<InputMask id="z" label="ZIP" name="zip" mask="zip" onChange={onChange} />);
    await user.type(screen.getByLabelText('ZIP'), '20001');
    expect(onChange).toHaveBeenLastCalledWith('20001', '20001');
  });
  test('backspace removes last digit', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<InputMask id="p" label="Phone" name="phone" mask="phone" onChange={onChange} />);
    await user.type(screen.getByLabelText('Phone'), '202555');
    await user.keyboard('{Backspace}');
    const calls = onChange.mock.calls;
    const lastRaw = calls[calls.length - 1][0];
    expect(lastRaw.length).toBeLessThan(6);
  });
});

describe('InputMask — Accessibility', () => {
  test('hint linked to input via aria-describedby', () => {
    render(<InputMask id="p" label="Phone" name="phone" mask="phone" hint="Format: (XXX) XXX-XXXX" />);
    const input = screen.getByLabelText('Phone');
    const described = input.getAttribute('aria-describedby');
    expect(described).toBeTruthy();
  });
  test('error linked to input via aria-describedby', () => {
    render(<InputMask id="p" label="Phone" name="phone" mask="phone" error="Invalid" />);
    const input = screen.getByLabelText('Phone');
    const described = input.getAttribute('aria-describedby');
    expect(described).toBeTruthy();
  });
  test('autocomplete="tel" for phone mask', () => {
    render(<InputMask id="p" label="Phone" name="phone" mask="phone" />);
    expect(screen.getByLabelText('Phone')).toHaveAttribute('autocomplete', 'tel');
  });
  test('autocomplete="postal-code" for zip mask', () => {
    render(<InputMask id="z" label="ZIP" name="zip" mask="zip" />);
    expect(screen.getByLabelText('ZIP')).toHaveAttribute('autocomplete', 'postal-code');
  });
  test('axe: zero violations', async () => {
    const { container } = render(<InputMask id="p" label="Phone number" name="phone" mask="phone" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('InputMask — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<InputMask id="p" label="Phone" name="phone" mask="phone" />);
    assertNoInlineEventHandlers(container);
  });
});
