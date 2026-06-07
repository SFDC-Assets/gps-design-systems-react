/**
 * StatementOfTruth — Test Suite
 * [USWDS] usa-fieldset, usa-legend, usa-input, usa-checkbox; error messages via usa-error-message
 * [A11Y]  fieldset+legend groups fields; name input autocomplete="off";
 *         error messages via aria-describedby + role="alert"; WCAG 3.3.1
 * [LWS]   No inline handlers; no storage writes; autocomplete="off" on name field
 * Spec: docs/component-requirements/statement-of-truth.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { StatementOfTruth } from './StatementOfTruth';

describe('StatementOfTruth — USWDS structure', () => {
  test('root fieldset has usa-fieldset class', () => {
    const { container } = render(
      <StatementOfTruth
        statementText="I certify the information is accurate."
        checkboxLabel="I agree to the statement above."
      />
    );
    assertUSWDSClass(container, 'usa-fieldset');
  });
  test('legend has usa-legend class', () => {
    const { container } = render(
      <StatementOfTruth statementText="I certify." checkboxLabel="I agree." />
    );
    assertUSWDSClass(container, 'usa-legend');
  });
  test('name input has usa-input class', () => {
    const { container } = render(
      <StatementOfTruth statementText="I certify." checkboxLabel="I agree." />
    );
    assertUSWDSClass(container, 'usa-input');
  });
  test('checkbox has usa-checkbox class', () => {
    const { container } = render(
      <StatementOfTruth statementText="I certify." checkboxLabel="I agree." />
    );
    assertUSWDSClass(container, 'usa-checkbox');
  });
});

describe('StatementOfTruth — Rendering', () => {
  test('statement text visible', () => {
    render(<StatementOfTruth statementText="I certify this information is accurate." checkboxLabel="I agree." />);
    expect(screen.getByText(/I certify this information is accurate/)).toBeInTheDocument();
  });
  test('name input with default label "Your full name"', () => {
    render(<StatementOfTruth statementText="." checkboxLabel="I agree." />);
    expect(screen.getByLabelText(/your full name/i)).toBeInTheDocument();
  });
  test('custom nameLabel prop used', () => {
    render(<StatementOfTruth statementText="." checkboxLabel="I agree." nameLabel="Full legal name" />);
    expect(screen.getByLabelText('Full legal name')).toBeInTheDocument();
  });
  test('checkbox label text visible', () => {
    render(<StatementOfTruth statementText="." checkboxLabel="I certify this is true." />);
    expect(screen.getByLabelText(/I certify this is true/)).toBeInTheDocument();
  });
});

describe('StatementOfTruth — Behavior', () => {
  test('valid name (no nameToMatch): onValidChange(true) when checkbox checked', async () => {
    const user = userEvent.setup();
    const onValidChange = vi.fn();
    render(<StatementOfTruth statementText="." checkboxLabel="I agree." onValidChange={onValidChange} />);
    await user.type(screen.getByLabelText(/your full name/i), 'Jane Smith');
    await user.click(screen.getByRole('checkbox'));
    expect(onValidChange).toHaveBeenCalledWith(true);
  });
  test('name mismatch when nameToMatch provided: onValidChange(false)', async () => {
    const user = userEvent.setup();
    const onValidChange = vi.fn();
    render(
      <StatementOfTruth
        statementText="."
        checkboxLabel="I agree."
        nameToMatch="Jane Smith"
        onValidChange={onValidChange}
      />
    );
    await user.type(screen.getByLabelText(/your full name/i), 'John Doe');
    await user.click(screen.getByRole('checkbox'));
    expect(onValidChange).toHaveBeenCalledWith(false);
  });
  test('case-insensitive name match succeeds', async () => {
    const user = userEvent.setup();
    const onValidChange = vi.fn();
    render(
      <StatementOfTruth statementText="." checkboxLabel="I agree." nameToMatch="Jane Smith" onValidChange={onValidChange} />
    );
    await user.type(screen.getByLabelText(/your full name/i), 'jane smith');
    await user.click(screen.getByRole('checkbox'));
    expect(onValidChange).toHaveBeenCalledWith(true);
  });
  test('whitespace trimmed before comparison', async () => {
    const user = userEvent.setup();
    const onValidChange = vi.fn();
    render(
      <StatementOfTruth statementText="." checkboxLabel="I agree." nameToMatch="Jane Smith" onValidChange={onValidChange} />
    );
    await user.type(screen.getByLabelText(/your full name/i), ' Jane Smith ');
    await user.click(screen.getByRole('checkbox'));
    expect(onValidChange).toHaveBeenCalledWith(true);
  });
  test('unchecking fires onValidChange(false)', async () => {
    const user = userEvent.setup();
    const onValidChange = vi.fn();
    render(<StatementOfTruth statementText="." checkboxLabel="I agree." onValidChange={onValidChange} />);
    await user.type(screen.getByLabelText(/your full name/i), 'Jane');
    await user.click(screen.getByRole('checkbox')); // check
    await user.click(screen.getByRole('checkbox')); // uncheck
    expect(onValidChange).toHaveBeenLastCalledWith(false);
  });
});

describe('StatementOfTruth — Accessibility', () => {
  test('name input has autocomplete="off"', () => {
    render(<StatementOfTruth statementText="." checkboxLabel="I agree." />);
    expect(screen.getByLabelText(/your full name/i)).toHaveAttribute('autocomplete', 'off');
  });
  test('name and checkbox are within same fieldset', () => {
    const { container } = render(<StatementOfTruth statementText="." checkboxLabel="I agree." />);
    const fieldset = container.querySelector('fieldset');
    expect(fieldset?.querySelector('input[type="text"]')).not.toBeNull();
    expect(fieldset?.querySelector('input[type="checkbox"]')).not.toBeNull();
  });
  test('external error for name shown when nameError prop provided', () => {
    render(<StatementOfTruth statementText="." checkboxLabel="I agree." nameError="Name is required" />);
    expect(screen.getByText(/name is required/i)).toBeInTheDocument();
  });
  test('axe: zero violations', async () => {
    const { container } = render(<StatementOfTruth statementText="I certify." checkboxLabel="I agree." />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('StatementOfTruth — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(<StatementOfTruth statementText="." checkboxLabel="I agree." />);
    assertNoInlineEventHandlers(container);
  });
});
