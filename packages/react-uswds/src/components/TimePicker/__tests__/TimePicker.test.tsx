/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { TimePicker, type TimePickerHandle } from '../TimePicker';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('TimePicker', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<TimePicker />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('renders controlled value in the native select', () => {
    renderWithProvider(
      <TimePicker
        label="Appointment time"
        step={30}
        value="09:00"
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('combobox')).toHaveValue('09:00');
  });

  it('fires onChange with the HH:MM string value when user selects', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <TimePicker
        label="Appointment time"
        step={30}
        value=""
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: '10:30' },
    });
    expect(handleChange).toHaveBeenCalledWith('10:30');
  });

  it('renders label text and links it to the select via htmlFor/id', () => {
    renderWithProvider(
      <TimePicker
        label="Appointment time"
        step={30}
        value=""
        onChange={() => {}}
      />
    );
    const label = screen.getByText('Appointment time');
    const select = screen.getByRole('combobox');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', select.id);
  });

  it('renders helpText and sets aria-describedby on the select', () => {
    renderWithProvider(
      <TimePicker
        label="Appointment time"
        helpText="Select a time for your appointment"
        step={30}
        value=""
        onChange={() => {}}
      />
    );
    expect(
      screen.getByText('Select a time for your appointment')
    ).toBeInTheDocument();
    const select = screen.getByRole('combobox');
    const hint = screen.getByText('Select a time for your appointment');
    expect(select).toHaveAttribute('aria-describedby');
    expect(select.getAttribute('aria-describedby')).toContain(hint.id);
  });

  it('renders time options based on step', () => {
    renderWithProvider(
      <TimePicker label="Time" step={60} value="" onChange={() => {}} />
    );
    // 60-min step: 24 options (midnight, 1 AM, ... 11 PM)
    expect(
      screen.getByRole('option', { name: '12:00 AM' })
    ).toBeInTheDocument();
    expect(screen.getByRole('option', { name: '1:00 AM' })).toBeInTheDocument();
    expect(
      screen.getByRole('option', { name: '11:00 PM' })
    ).toBeInTheDocument();
  });

  it('reportValidity returns false and shows error when required and empty', () => {
    const ref = createRef<TimePickerHandle>();
    renderWithProvider(
      <TimePicker
        ref={ref}
        required
        label="Appointment time"
        step={30}
        value=""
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

  it('reportValidity returns true when required and value present', () => {
    const ref = createRef<TimePickerHandle>();
    renderWithProvider(
      <TimePicker
        ref={ref}
        required
        label="Appointment time"
        step={30}
        value="09:00"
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
    const ref = createRef<TimePickerHandle>();
    renderWithProvider(
      <TimePicker
        ref={ref}
        required
        label="Appointment time"
        step={30}
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Please select an appointment time');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please select an appointment time'
    );
  });

  it('checkValidity returns false when required and empty', () => {
    const ref = createRef<TimePickerHandle>();
    renderWithProvider(
      <TimePicker
        ref={ref}
        required
        label="Appointment time"
        step={30}
        value=""
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(false);
  });

  it('checkValidity returns true when required and value present', () => {
    const ref = createRef<TimePickerHandle>();
    renderWithProvider(
      <TimePicker
        ref={ref}
        required
        label="Appointment time"
        step={30}
        value="09:00"
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('disabled prop makes the native select disabled', () => {
    renderWithProvider(
      <TimePicker
        label="Appointment time"
        step={30}
        disabled
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<TimePickerHandle>();
    renderWithProvider(
      <TimePicker
        ref={ref}
        required
        label="Appointment time"
        step={30}
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('combobox')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <TimePicker
        label="Appointment time"
        step={30}
        value="09:00"
        onChange={() => {}}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on the select when required=true', () => {
    render(<TimePicker label="Time" fieldName="time" value="" onChange={() => {}} required />);
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    render(<TimePicker label="Time" fieldName="time" value="" onChange={() => {}} />);
    expect(screen.getByRole('combobox')).not.toHaveAttribute('aria-required');
  });
});
