/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { MemorableDate, type MemorableDateHandle } from '../MemorableDate';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('MemorableDate', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<MemorableDate />);
    expect(screen.getByLabelText('Month')).toBeInTheDocument();
    expect(screen.getByLabelText('Day')).toBeInTheDocument();
    expect(screen.getByLabelText('Year')).toBeInTheDocument();
  });

  it('renders legend text', () => {
    renderWithProvider(
      <MemorableDate
        legend="Date of birth"
        value={{ month: '', day: '', year: '' }}
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Date of birth')).toBeInTheDocument();
  });

  it('renders helpText', () => {
    renderWithProvider(
      <MemorableDate
        legend="Date of birth"
        helpText="For example: January 19 2000"
        value={{ month: '', day: '', year: '' }}
        onChange={() => {}}
      />
    );
    expect(
      screen.getByText('For example: January 19 2000')
    ).toBeInTheDocument();
  });

  it('renders controlled month value in the select', () => {
    renderWithProvider(
      <MemorableDate
        legend="DOB"
        value={{ month: '6', day: '15', year: '1990' }}
        onChange={() => {}}
      />
    );
    expect(screen.getByLabelText('Month')).toHaveValue('6');
  });

  it('renders controlled day value in the day input', () => {
    renderWithProvider(
      <MemorableDate
        legend="DOB"
        value={{ month: '6', day: '15', year: '1990' }}
        onChange={() => {}}
      />
    );
    expect(screen.getByLabelText('Day')).toHaveValue('15');
  });

  it('renders controlled year value in the year input', () => {
    renderWithProvider(
      <MemorableDate
        legend="DOB"
        value={{ month: '6', day: '15', year: '1990' }}
        onChange={() => {}}
      />
    );
    expect(screen.getByLabelText('Year')).toHaveValue('1990');
  });

  it('fires onChange with updated month when month select changes', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <MemorableDate
        legend="DOB"
        value={{ month: '', day: '', year: '' }}
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByLabelText('Month'), {
      target: { value: '3' },
    });
    expect(handleChange).toHaveBeenCalledWith({
      month: '3',
      day: '',
      year: '',
    });
  });

  it('fires onChange with updated day when day input changes', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <MemorableDate
        legend="DOB"
        value={{ month: '', day: '', year: '' }}
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByLabelText('Day'), { target: { value: '5' } });
    expect(handleChange).toHaveBeenCalledWith({
      month: '',
      day: '5',
      year: '',
    });
  });

  it('fires onChange with updated year when year input changes', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <MemorableDate
        legend="DOB"
        value={{ month: '', day: '', year: '' }}
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByLabelText('Year'), {
      target: { value: '2000' },
    });
    expect(handleChange).toHaveBeenCalledWith({
      month: '',
      day: '',
      year: '2000',
    });
  });

  it('reportValidity returns false and shows error when required and incomplete', () => {
    const ref = createRef<MemorableDateHandle>();
    renderWithProvider(
      <MemorableDate
        ref={ref}
        required
        legend="DOB"
        value={{ month: '', day: '', year: '' }}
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

  it('reportValidity returns true when required and all fields filled', () => {
    const ref = createRef<MemorableDateHandle>();
    renderWithProvider(
      <MemorableDate
        ref={ref}
        required
        legend="DOB"
        value={{ month: '6', day: '15', year: '1990' }}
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
    const ref = createRef<MemorableDateHandle>();
    renderWithProvider(
      <MemorableDate
        ref={ref}
        required
        legend="DOB"
        value={{ month: '', day: '', year: '' }}
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Please enter your date of birth');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter your date of birth'
    );
  });

  it('checkValidity returns false when required and fields empty', () => {
    const ref = createRef<MemorableDateHandle>();
    renderWithProvider(
      <MemorableDate
        ref={ref}
        required
        legend="DOB"
        value={{ month: '', day: '', year: '' }}
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(false);
  });

  it('checkValidity returns true when required and all fields filled', () => {
    const ref = createRef<MemorableDateHandle>();
    renderWithProvider(
      <MemorableDate
        ref={ref}
        required
        legend="DOB"
        value={{ month: '6', day: '15', year: '1990' }}
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('disabled prop disables all fields', () => {
    renderWithProvider(
      <MemorableDate
        legend="DOB"
        disabled
        value={{ month: '', day: '', year: '' }}
        onChange={() => {}}
      />
    );
    expect(screen.getByLabelText('Month')).toBeDisabled();
    expect(screen.getByLabelText('Day')).toBeDisabled();
    expect(screen.getByLabelText('Year')).toBeDisabled();
  });

  it('shows aria-invalid=true on all fields when in error state', () => {
    const ref = createRef<MemorableDateHandle>();
    renderWithProvider(
      <MemorableDate
        ref={ref}
        required
        legend="DOB"
        value={{ month: '', day: '', year: '' }}
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByLabelText('Month')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
    expect(screen.getByLabelText('Day')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
    expect(screen.getByLabelText('Year')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <MemorableDate
        legend="Date of birth"
        value={{ month: '6', day: '15', year: '1990' }}
        onChange={() => {}}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('blur on a partially completed date shows a validation error', () => {
    renderWithProvider(
      <MemorableDate
        required
        legend="DOB"
        value={{ month: '6', day: '', year: '' }}
        onChange={() => {}}
      />
    );
    fireEvent.blur(screen.getByLabelText('Month'));
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on month/day/year inputs when required=true', () => {
    renderWithProvider(
      <MemorableDate
        label="Date of birth"
        fieldName="dob"
        value={{ month: '', day: '', year: '' }}
        onChange={() => {}}
        required
      />
    );
    expect(screen.getByLabelText('Month')).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText('Day')).toHaveAttribute('aria-required', 'true');
    expect(screen.getByLabelText('Year')).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    renderWithProvider(
      <MemorableDate
        label="Date of birth"
        fieldName="dob"
        value={{ month: '', day: '', year: '' }}
        onChange={() => {}}
      />
    );
    expect(screen.getByLabelText('Month')).not.toHaveAttribute('aria-required');
  });
});
