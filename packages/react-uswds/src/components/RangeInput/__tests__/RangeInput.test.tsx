/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { RangeInput, type RangeInputHandle } from '../RangeInput';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('RangeInput', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<RangeInput />);
    expect(screen.getByRole('slider')).toBeInTheDocument();
  });

  it('renders controlled value in the native range input', () => {
    renderWithProvider(
      <RangeInput label="Volume" value="50" onChange={() => {}} />
    );
    expect(screen.getByRole('slider')).toHaveValue('50');
  });

  it('fires onChange with the string value when user changes the range', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <RangeInput label="Volume" value="0" onChange={handleChange} />
    );
    fireEvent.change(screen.getByRole('slider'), { target: { value: '75' } });
    expect(handleChange).toHaveBeenCalledWith('75');
  });

  it('renders label text and links it to the slider via htmlFor/id', () => {
    renderWithProvider(
      <RangeInput label="Volume" value="50" onChange={() => {}} />
    );
    const label = screen.getByText('Volume');
    const slider = screen.getByRole('slider');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', slider.id);
  });

  it('reportValidity returns true when value is present', () => {
    const ref = createRef<RangeInputHandle>();
    renderWithProvider(
      <RangeInput ref={ref} label="Volume" value="50" onChange={() => {}} />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(true);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('setCustomValidity followed by reportValidity shows custom message when required and empty', () => {
    const ref = createRef<RangeInputHandle>();
    renderWithProvider(
      <RangeInput
        ref={ref}
        required
        label="Volume"
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Please set a value');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Please set a value');
  });

  it('checkValidity returns true when value is present', () => {
    const ref = createRef<RangeInputHandle>();
    renderWithProvider(
      <RangeInput ref={ref} label="Volume" value="50" onChange={() => {}} />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('disabled prop makes the native slider disabled', () => {
    renderWithProvider(
      <RangeInput label="Volume" disabled value="50" onChange={() => {}} />
    );
    expect(screen.getByRole('slider')).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state after reportValidity', () => {
    const ref = createRef<RangeInputHandle>();
    renderWithProvider(
      <RangeInput
        ref={ref}
        required
        label="Volume"
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('slider')).toHaveAttribute('aria-invalid', 'true');
  });

  it('textUnit prop sets aria-valuetext on the slider', () => {
    renderWithProvider(
      <RangeInput label="Volume" value="50" textUnit="%" onChange={() => {}} />
    );
    expect(screen.getByRole('slider')).toHaveAttribute(
      'aria-valuetext',
      '50 %'
    );
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <RangeInput label="Volume" value="50" onChange={() => {}} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
