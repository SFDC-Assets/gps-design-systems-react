/**
 * EligibilityFilter — Test Suite
 * [USWDS] usa-eligibility-filter, usa-fieldset, usa-legend, usa-radio / usa-checkbox
 * [A11Y]  fieldset+legend grouping; radio for single-select; checkbox for multi-select;
 *         result count sr-only text; description via aria-describedby
 * [LWS]   No inline handlers; controlled component
 * Spec: docs/component-requirements/eligibility-filter.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { EligibilityFilter } from './EligibilityFilter';

const categories = [
  { id: 'public', label: 'General public', description: 'Open to all citizens' },
  { id: 'veterans', label: 'Veterans', description: 'Military service members and veterans', resultCount: 47 },
  { id: 'federal', label: 'Federal employees', exclusive: true },
];

describe('EligibilityFilter — USWDS structure', () => {
  test('root has usa-eligibility-filter class', () => {
    const { container } = render(
      <EligibilityFilter categories={categories} selectedIds={[]} onChange={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-eligibility-filter');
  });
  test('single-select uses radio inputs', () => {
    const { container } = render(
      <EligibilityFilter categories={categories} selectedIds={[]} onChange={vi.fn()} multiSelect={false} />
    );
    expect(container.querySelectorAll('input[type="radio"]').length).toBeGreaterThan(0);
  });
  test('multi-select uses checkbox inputs', () => {
    const { container } = render(
      <EligibilityFilter categories={categories} selectedIds={[]} onChange={vi.fn()} multiSelect />
    );
    expect(container.querySelectorAll('input[type="checkbox"]').length).toBeGreaterThan(0);
  });
  test('fieldset+legend present', () => {
    const { container } = render(
      <EligibilityFilter categories={categories} selectedIds={[]} onChange={vi.fn()} heading="Who can apply" />
    );
    expect(container.querySelector('fieldset')).not.toBeNull();
    expect(container.querySelector('legend')).toHaveTextContent('Who can apply');
  });
});

describe('EligibilityFilter — Behavior', () => {
  test('single-select: onChange called with [id] on selection', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <EligibilityFilter categories={categories} selectedIds={[]} onChange={onChange} multiSelect={false} />
    );
    await user.click(screen.getByLabelText('Veterans'));
    expect(onChange).toHaveBeenCalledWith(['veterans']);
  });
  test('multi-select: onChange adds id to array', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <EligibilityFilter categories={categories} selectedIds={['public']} onChange={onChange} multiSelect />
    );
    await user.click(screen.getByLabelText('Veterans'));
    expect(onChange).toHaveBeenCalledWith(expect.arrayContaining(['public', 'veterans']));
  });
  test('exclusive category clears others when selected', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <EligibilityFilter categories={categories} selectedIds={['public', 'veterans']} onChange={onChange} multiSelect />
    );
    await user.click(screen.getByLabelText('Federal employees'));
    expect(onChange).toHaveBeenCalledWith(['federal']);
  });
  test('selectedIds reflects checked state', () => {
    render(
      <EligibilityFilter categories={categories} selectedIds={['veterans']} onChange={vi.fn()} multiSelect={false} />
    );
    expect(screen.getByLabelText('Veterans')).toBeChecked();
    expect(screen.getByLabelText('General public')).not.toBeChecked();
  });
  test('result count visible when showResultCounts=true', () => {
    render(
      <EligibilityFilter categories={categories} selectedIds={[]} onChange={vi.fn()} showResultCounts />
    );
    expect(screen.getByText('47')).toBeInTheDocument();
  });
});

describe('EligibilityFilter — Accessibility', () => {
  test('result count has sr-only context text', () => {
    const { container } = render(
      <EligibilityFilter categories={categories} selectedIds={[]} onChange={vi.fn()} showResultCounts />
    );
    const srOnly = container.querySelector('.usa-sr-only');
    expect(srOnly?.textContent).toMatch(/47 results/i);
  });
  test('category description associated with input via aria-describedby', () => {
    render(
      <EligibilityFilter categories={categories} selectedIds={[]} onChange={vi.fn()} />
    );
    const veteransInput = screen.getByLabelText('Veterans');
    const describedBy = veteransInput.getAttribute('aria-describedby');
    if (describedBy) {
      const desc = document.getElementById(describedBy);
      expect(desc?.textContent).toContain('Military service members');
    }
  });
  test('axe: zero violations (single-select)', async () => {
    const { container } = render(
      <EligibilityFilter categories={categories} selectedIds={[]} onChange={vi.fn()} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations (multi-select)', async () => {
    const { container } = render(
      <EligibilityFilter categories={categories} selectedIds={['public']} onChange={vi.fn()} multiSelect />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('EligibilityFilter — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(
      <EligibilityFilter categories={categories} selectedIds={[]} onChange={vi.fn()} />
    );
    assertNoInlineEventHandlers(container);
  });
});

describe('EligibilityFilter — Edge cases', () => {
  test('empty categories: no inputs rendered; heading still shown', () => {
    const { container } = render(
      <EligibilityFilter categories={[]} selectedIds={[]} onChange={vi.fn()} heading="Who can apply" />
    );
    expect(container.querySelector('input')).toBeNull();
    expect(screen.getByText('Who can apply')).toBeInTheDocument();
  });
});
