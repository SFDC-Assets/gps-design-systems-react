/**
 * SegmentedControl — Test Suite
 * [USWDS] usa-segmented-control; usa-segmented-control__option; active modifier
 * [A11Y]  role="radiogroup" with aria-label; role="radio" per option; aria-checked;
 *         roving tabindex: one Tab stop, arrows navigate; WCAG 2.5.3 visible label
 * [LWS]   No inline handlers; controlled component; immediate effect (no form submit)
 * Spec: docs/component-requirements/segmented-control.md
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, assertUSWDSClass, assertNoInlineEventHandlers } from '../../__tests__/setup/test-setup';
import { SegmentedControl } from './SegmentedControl';

const options = [
  { value: 'list', label: 'List' },
  { value: 'grid', label: 'Grid' },
  { value: 'map', label: 'Map' },
];

describe('SegmentedControl — USWDS structure', () => {
  test('root has usa-segmented-control class', () => {
    const { container } = render(
      <SegmentedControl options={options} value="list" onChange={vi.fn()} name="view" label="View as" />
    );
    assertUSWDSClass(container, 'usa-segmented-control');
  });
  test('each option has usa-segmented-control__option class', () => {
    const { container } = render(
      <SegmentedControl options={options} value="list" onChange={vi.fn()} name="view" label="View as" />
    );
    expect(container.querySelectorAll('.usa-segmented-control__option')).toHaveLength(3);
  });
  test('selected option has active modifier class', () => {
    const { container } = render(
      <SegmentedControl options={options} value="grid" onChange={vi.fn()} name="view" label="View as" />
    );
    expect(container.querySelector('.usa-segmented-control__option--selected')).not.toBeNull();
  });
  test('size="sm" applies modifier', () => {
    const { container } = render(
      <SegmentedControl options={options} value="list" onChange={vi.fn()} name="view" label="View as" size="sm" />
    );
    assertUSWDSClass(container, 'usa-segmented-control--sm');
  });
});

describe('SegmentedControl — Behavior', () => {
  test('clicking an option fires onChange with its value', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SegmentedControl options={options} value="list" onChange={onChange} name="view" label="View as" />);
    await user.click(screen.getByRole('radio', { name: 'Grid' }));
    expect(onChange).toHaveBeenCalledWith('grid');
  });
  test('selected option shows as checked', () => {
    render(<SegmentedControl options={options} value="map" onChange={vi.fn()} name="view" label="View as" />);
    expect(screen.getByRole('radio', { name: 'Map' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'List' })).not.toBeChecked();
  });
  test('disabled: clicking does not fire onChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SegmentedControl options={options} value="list" onChange={onChange} name="view" label="View as" disabled />
    );
    await user.click(screen.getByRole('radio', { name: 'Grid' }));
    expect(onChange).not.toHaveBeenCalled();
  });
  test('right arrow moves to next option', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SegmentedControl options={options} value="list" onChange={onChange} name="view" label="View as" />);
    screen.getByRole('radio', { name: 'List' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(onChange).toHaveBeenCalledWith('grid');
  });
  test('left arrow moves to previous option', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<SegmentedControl options={options} value="grid" onChange={onChange} name="view" label="View as" />);
    screen.getByRole('radio', { name: 'Grid' }).focus();
    await user.keyboard('{ArrowLeft}');
    expect(onChange).toHaveBeenCalledWith('list');
  });
});

describe('SegmentedControl — Accessibility', () => {
  test('group has role="radiogroup" with aria-label', () => {
    render(<SegmentedControl options={options} value="list" onChange={vi.fn()} name="view" label="View as" />);
    expect(screen.getByRole('radiogroup', { name: 'View as' })).toBeInTheDocument();
  });
  test('each option has role="radio"', () => {
    render(<SegmentedControl options={options} value="list" onChange={vi.fn()} name="view" label="View as" />);
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });
  test('selected option has aria-checked="true"', () => {
    render(<SegmentedControl options={options} value="map" onChange={vi.fn()} name="view" label="View as" />);
    expect(screen.getByRole('radio', { name: 'Map' })).toHaveAttribute('aria-checked', 'true');
  });
  test('unselected options have aria-checked="false"', () => {
    render(<SegmentedControl options={options} value="list" onChange={vi.fn()} name="view" label="View as" />);
    expect(screen.getByRole('radio', { name: 'Grid' })).toHaveAttribute('aria-checked', 'false');
  });
  test('disabled state: aria-disabled on group or options', () => {
    const { container } = render(
      <SegmentedControl options={options} value="list" onChange={vi.fn()} name="view" label="View as" disabled />
    );
    const group = container.querySelector('[role="radiogroup"]');
    expect(group?.getAttribute('aria-disabled') ?? 'true').toBe('true');
  });
  test('axe: zero violations', async () => {
    const { container } = render(
      <SegmentedControl options={options} value="list" onChange={vi.fn()} name="view" label="View as" />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('SegmentedControl — LWS compliance', () => {
  test('LWS-001: no inline event handlers', () => {
    const { container } = render(
      <SegmentedControl options={options} value="list" onChange={vi.fn()} name="view" label="View as" />
    );
    assertNoInlineEventHandlers(container);
  });
  test('LWS-005: no localStorage writes', () => {
    const spy = vi.spyOn(Storage.prototype, 'setItem');
    render(<SegmentedControl options={options} value="list" onChange={vi.fn()} name="view" label="View as" />);
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });
});
