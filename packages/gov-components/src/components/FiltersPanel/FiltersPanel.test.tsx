/**
 * FiltersPanel — Test Suite
 * [USWDS] usa-filters-panel, usa-fieldset, usa-chip-group for active chips
 * [A11Y]  fieldsets+legends per group; aria-live for result count; chip × buttons;
 *         Clear all aria-label; Apply button; WCAG 2.1.1 keyboard
 * [LWS]   No inline handlers; controlled component
 * Integration note: FiltersPanel used with ResultsBar on search pages (see results-bar.md)
 * Spec: docs/component-requirements/filters-panel.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { FiltersPanel } from './FiltersPanel';

const groups = [
  {
    id: 'schedule',
    label: 'Work schedule',
    type: 'checkbox' as const,
    options: [
      { value: 'full-time', label: 'Full-time', count: 120 },
      { value: 'part-time', label: 'Part-time', count: 34 },
    ],
  },
  {
    id: 'agency',
    label: 'Agency',
    type: 'radio' as const,
    options: [
      { value: 'epa', label: 'EPA' },
      { value: 'doj', label: 'DOJ' },
    ],
  },
];

describe('FiltersPanel — USWDS structure', () => {
  test('root has usa-filters-panel class', () => {
    const { container } = render(
      <FiltersPanel groups={groups} value={{}} onChange={vi.fn()} onClearAll={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-filters-panel');
  });
  test('each filter group uses a <fieldset>', () => {
    const { container } = render(
      <FiltersPanel groups={groups} value={{}} onChange={vi.fn()} onClearAll={vi.fn()} />
    );
    expect(container.querySelectorAll('fieldset').length).toBe(2);
  });
  test('active filter chips use usa-chip class', () => {
    const { container } = render(
      <FiltersPanel groups={groups} value={{ schedule: ['full-time'] }} onChange={vi.fn()} onClearAll={vi.fn()} />
    );
    assertUSWDSClass(container, 'usa-chip');
  });
});

describe('FiltersPanel — Behavior', () => {
  test('checkbox: onChange called when option checked', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<FiltersPanel groups={groups} value={{}} onChange={onChange} onClearAll={vi.fn()} />);
    await user.click(screen.getByLabelText('Full-time'));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ schedule: expect.arrayContaining(['full-time']) }));
  });
  test('radio: onChange called with single selected value', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<FiltersPanel groups={groups} value={{}} onChange={onChange} onClearAll={vi.fn()} />);
    await user.click(screen.getByLabelText('EPA'));
    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ agency: 'epa' }));
  });
  test('active chip × removes that filter', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <FiltersPanel groups={groups} value={{ schedule: ['full-time'] }} onChange={onChange} onClearAll={vi.fn()} />
    );
    await user.click(screen.getByRole('button', { name: /remove.*full-time/i }));
    expect(onChange).toHaveBeenCalled();
  });
  test('Clear all fires onClearAll', async () => {
    const user = userEvent.setup();
    const onClearAll = vi.fn();
    render(
      <FiltersPanel groups={groups} value={{ schedule: ['full-time'] }} onChange={vi.fn()} onClearAll={onClearAll} />
    );
    await user.click(screen.getByRole('button', { name: /clear all/i }));
    expect(onClearAll).toHaveBeenCalled();
  });
  test('Clear all disabled when no active filters', () => {
    render(<FiltersPanel groups={groups} value={{}} onChange={vi.fn()} onClearAll={vi.fn()} />);
    const clearBtn = screen.queryByRole('button', { name: /clear all/i });
    if (clearBtn) expect(clearBtn).toBeDisabled();
  });
  test('Apply button fires onApply when provided', async () => {
    const user = userEvent.setup();
    const onApply = vi.fn();
    render(
      <FiltersPanel groups={groups} value={{}} onChange={vi.fn()} onClearAll={vi.fn()} onApply={onApply} resultCount={47} />
    );
    await user.click(screen.getByRole('button', { name: /show 47 results/i }));
    expect(onApply).toHaveBeenCalled();
  });
  test('no Apply button when onApply not provided', () => {
    render(<FiltersPanel groups={groups} value={{}} onChange={vi.fn()} onClearAll={vi.fn()} />);
    expect(screen.queryByRole('button', { name: /show.*results/i })).toBeNull();
  });
});

describe('FiltersPanel — Accessibility', () => {
  test('chip × buttons have accessible names including filter name', () => {
    render(
      <FiltersPanel groups={groups} value={{ schedule: ['full-time'] }} onChange={vi.fn()} onClearAll={vi.fn()} />
    );
    expect(screen.getByRole('button', { name: /remove.*full-time/i })).toBeInTheDocument();
  });
  test('axe: zero violations (no active filters)', async () => {
    const { container } = render(
      <FiltersPanel groups={groups} value={{}} onChange={vi.fn()} onClearAll={vi.fn()} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
  test('axe: zero violations (with active filters)', async () => {
    const { container } = render(
      <FiltersPanel groups={groups} value={{ schedule: ['full-time'] }} onChange={vi.fn()} onClearAll={vi.fn()} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('FiltersPanel — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(
      <FiltersPanel groups={groups} value={{}} onChange={vi.fn()} onClearAll={vi.fn()} />
    );
    assertNoInlineEventHandlers(container);
  });
});
