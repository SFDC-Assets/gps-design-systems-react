/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import {
  DateRangePicker,
  type DateRangePickerHandle,
} from '../DateRangePicker';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('DateRangePicker', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<DateRangePicker />);
    // Should render two date pickers
    const inputs = screen.getAllByPlaceholderText('mm/dd/yyyy');
    expect(inputs).toHaveLength(2);
  });

  it('renders start and end labels', () => {
    renderWithProvider(
      <DateRangePicker
        startLabel="Start date"
        endLabel="End date"
        value={{ start: '', end: '' }}
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Start date')).toBeInTheDocument();
    expect(screen.getByText('End date')).toBeInTheDocument();
  });

  it('renders helpText', () => {
    renderWithProvider(
      <DateRangePicker
        helpText="Select a date range"
        value={{ start: '', end: '' }}
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Select a date range')).toBeInTheDocument();
  });

  it('fires onChange with start field when start date is changed via calendar', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <DateRangePicker
        startLabel="Start date"
        endLabel="End date"
        value={{ start: '', end: '' }}
        onChange={handleChange}
      />
    );
    // Open start calendar (first toggle button)
    const toggleBtns = screen.getAllByRole('button', {
      name: /toggle calendar/i,
    });
    fireEvent.click(toggleBtns[0]);
    // Click on the 10th
    const dayBtns = screen.getAllByRole('button', { name: /\b10\b/ });
    fireEvent.click(dayBtns[0]);
    expect(handleChange).toHaveBeenCalledWith(
      expect.objectContaining({
        start: expect.stringMatching(/^\d{4}-\d{2}-10$/),
      }),
      'start'
    );
  });

  it('reportValidity returns false and shows error when required and both dates empty', () => {
    const ref = createRef<DateRangePickerHandle>();
    renderWithProvider(
      <DateRangePicker
        ref={ref}
        required
        startLabel="Start date"
        endLabel="End date"
        value={{ start: '', end: '' }}
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(false);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('reportValidity returns true when required and both dates present', () => {
    const ref = createRef<DateRangePickerHandle>();
    renderWithProvider(
      <DateRangePicker
        ref={ref}
        required
        startLabel="Start date"
        endLabel="End date"
        value={{ start: '2026-06-01', end: '2026-06-30' }}
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(true);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('setCustomValidity followed by reportValidity shows custom message', () => {
    const ref = createRef<DateRangePickerHandle>();
    renderWithProvider(
      <DateRangePicker
        ref={ref}
        required
        startLabel="Start date"
        endLabel="End date"
        value={{ start: '', end: '' }}
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Please provide a date range');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please provide a date range'
    );
  });

  it('checkValidity returns false when required and dates empty', () => {
    const ref = createRef<DateRangePickerHandle>();
    renderWithProvider(
      <DateRangePicker
        ref={ref}
        required
        startLabel="Start date"
        endLabel="End date"
        value={{ start: '', end: '' }}
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(false);
  });

  it('checkValidity returns true when required and both dates present', () => {
    const ref = createRef<DateRangePickerHandle>();
    renderWithProvider(
      <DateRangePicker
        ref={ref}
        required
        startLabel="Start date"
        endLabel="End date"
        value={{ start: '2026-06-01', end: '2026-06-30' }}
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('disabled prop disables both pickers', () => {
    renderWithProvider(
      <DateRangePicker
        startLabel="Start date"
        endLabel="End date"
        disabled
        value={{ start: '', end: '' }}
        onChange={() => {}}
      />
    );
    const inputs = screen.getAllByPlaceholderText('mm/dd/yyyy');
    expect(inputs[0]).toBeDisabled();
    expect(inputs[1]).toBeDisabled();
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <DateRangePicker
        startLabel="Start date"
        endLabel="End date"
        value={{ start: '2026-06-01', end: '2026-06-30' }}
        onChange={() => {}}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('error clears when valid dates are subsequently provided', () => {
    const ref = createRef<DateRangePickerHandle>();
    const { rerender } = renderWithProvider(
      <DateRangePicker
        ref={ref}
        required
        startLabel="Start"
        endLabel="End"
        value={{ start: '', end: '' }}
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toBeInTheDocument();
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <DateRangePicker
          ref={ref}
          required
          startLabel="Start"
          endLabel="End"
          value={{ start: '2026-01-01', end: '2026-12-31' }}
          onChange={() => {}}
        />
      </SfGpsDsUsGovProvider>
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  // ── USWDS B2-1: date range picker must use fieldset/legend grouping ─────────
  // The group label must be associated with both date inputs so screen readers
  // announce the group purpose before each individual label.
  // WCAG 1.3.1, 3.3.2.

  it('[B2-1] wraps both date inputs in a <fieldset>', () => {
    renderWithProvider(
      <DateRangePicker
        startLabel="Start date"
        endLabel="End date"
        value={{ start: '', end: '' }}
        onChange={() => {}}
      />
    );
    expect(document.querySelector('fieldset')).toBeInTheDocument();
  });

  it('[B2-1] fieldset has a <legend> that provides the group label', () => {
    renderWithProvider(
      <DateRangePicker
        label="Travel dates"
        startLabel="Departure"
        endLabel="Return"
        value={{ start: '', end: '' }}
        onChange={() => {}}
      />
    );
    const legend = document.querySelector('legend');
    expect(legend).toBeInTheDocument();
    expect(legend!.textContent).toBe('Travel dates');
  });
});
