/**
 * NumberInput — Test Suite
 * [USWDS] usa-form-group, usa-input, usa-input-group (for prefix/suffix/stepper)
 * [A11Y]  label association; aria-valuemin/max/now; stepper button aria-labels;
 *         prefix/suffix aria-hidden; error via role="alert"
 * [LWS]   No inline handlers; type="text" inputmode="numeric" (not type="number")
 * Spec: docs/component-requirements/number-input.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { NumberInput } from './NumberInput';

describe('NumberInput — USWDS structure', () => {
  test('root has usa-form-group class', () => {
    const { container } = render(<NumberInput id="qty" label="Quantity" name="qty" value={1} onChange={vi.fn()} />);
    assertUSWDSClass(container, 'usa-form-group');
  });
  test('input has usa-input class', () => {
    const { container } = render(<NumberInput id="qty" label="Quantity" name="qty" value={1} onChange={vi.fn()} />);
    assertUSWDSClass(container, 'usa-input');
  });
  test('input-group class present when showStepper=true', () => {
    const { container } = render(
      <NumberInput id="qty" label="Quantity" name="qty" value={5} onChange={vi.fn()} showStepper />
    );
    assertUSWDSClass(container, 'usa-input-group');
  });
  test('error state: usa-form-group--error on root', () => {
    const { container } = render(
      <NumberInput id="qty" label="Quantity" name="qty" value={1} onChange={vi.fn()} error="Enter a number between 1–100" />
    );
    assertUSWDSClass(container, 'usa-form-group--error');
  });
});

describe('NumberInput — Rendering', () => {
  test('label associated with input', () => {
    render(<NumberInput id="num-test" label="Number of applicants" name="num" value={1} onChange={vi.fn()} />);
    expect(screen.getByLabelText('Number of applicants')).toBeInTheDocument();
  });
  test('input type is "text" with inputmode="numeric"', () => {
    render(<NumberInput id="n" label="Count" name="count" value={5} onChange={vi.fn()} />);
    const input = screen.getByLabelText('Count');
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveAttribute('inputmode', 'numeric');
  });
  test('stepper buttons shown when showStepper=true', () => {
    render(<NumberInput id="n" label="Count" name="count" value={5} onChange={vi.fn()} showStepper />);
    expect(screen.getByRole('button', { name: /increase count/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /decrease count/i })).toBeInTheDocument();
  });
  test('no stepper buttons when showStepper=false (default)', () => {
    render(<NumberInput id="n" label="Count" name="count" value={5} onChange={vi.fn()} />);
    expect(screen.queryByRole('button', { name: /increase/i })).toBeNull();
  });
  test('prefix text visible when provided', () => {
    render(<NumberInput id="n" label="Amount" name="amount" value={10} onChange={vi.fn()} prefix="$" />);
    expect(screen.getByText('$')).toBeInTheDocument();
  });
  test('suffix text visible when provided', () => {
    render(<NumberInput id="n" label="Distance" name="dist" value={5} onChange={vi.fn()} suffix="miles" />);
    expect(screen.getByText('miles')).toBeInTheDocument();
  });
});

describe('NumberInput — Behavior', () => {
  test('+ button fires onChange with incremented value', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<NumberInput id="n" label="Count" name="count" value={5} onChange={onChange} showStepper step={1} max={10} />);
    await user.click(screen.getByRole('button', { name: /increase count/i }));
    expect(onChange).toHaveBeenCalledWith(6);
  });
  test('− button fires onChange with decremented value', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<NumberInput id="n" label="Count" name="count" value={5} onChange={onChange} showStepper step={1} min={0} />);
    await user.click(screen.getByRole('button', { name: /decrease count/i }));
    expect(onChange).toHaveBeenCalledWith(4);
  });
  test('− button disabled at min value', () => {
    render(<NumberInput id="n" label="Count" name="count" value={0} onChange={vi.fn()} showStepper min={0} />);
    expect(screen.getByRole('button', { name: /decrease count/i })).toBeDisabled();
  });
  test('+ button disabled at max value', () => {
    render(<NumberInput id="n" label="Count" name="count" value={10} onChange={vi.fn()} showStepper max={10} />);
    expect(screen.getByRole('button', { name: /increase count/i })).toBeDisabled();
  });
  test('non-numeric input is filtered', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<NumberInput id="n" label="Count" name="count" value={''} onChange={onChange} />);
    await user.type(screen.getByLabelText('Count'), 'abc');
    const calls = onChange.mock.calls;
    calls.forEach(([val]) => expect(/^\d*$/.test(String(val ?? ''))).toBe(true));
  });
  test('clearing field fires onChange("")', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<NumberInput id="n" label="Count" name="count" value={5} onChange={onChange} />);
    await user.clear(screen.getByLabelText('Count'));
    expect(onChange).toHaveBeenCalledWith('');
  });
});

describe('NumberInput — Accessibility', () => {
  test('aria-valuemin/max/now on input', () => {
    render(<NumberInput id="n" label="Count" name="count" value={5} onChange={vi.fn()} min={1} max={10} />);
    const input = screen.getByLabelText('Count');
    expect(input).toHaveAttribute('aria-valuemin', '1');
    expect(input).toHaveAttribute('aria-valuemax', '10');
    expect(input).toHaveAttribute('aria-valuenow', '5');
  });
  test('prefix/suffix have aria-hidden="true"', () => {
    const { container } = render(
      <NumberInput id="n" label="Amount" name="amount" value={5} onChange={vi.fn()} prefix="$" suffix="USD" />
    );
    container.querySelectorAll('.usa-input-prefix, .usa-input-suffix').forEach(el => {
      expect(el).toHaveAttribute('aria-hidden', 'true');
    });
  });
  test('axe: zero violations', async () => {
    const { container } = render(<NumberInput id="n" label="Number of applicants" name="num" value={5} onChange={vi.fn()} />);
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations with stepper', async () => {
    const { container } = render(
      <NumberInput id="n" label="Count" name="count" value={5} onChange={vi.fn()} showStepper min={0} max={20} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('NumberInput — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<NumberInput id="n" label="Count" name="count" value={5} onChange={vi.fn()} />);
    assertNoInlineEventHandlers(container);
  });
});
