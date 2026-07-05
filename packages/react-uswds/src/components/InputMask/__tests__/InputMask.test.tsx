/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { InputMask, type InputMaskHandle } from '../InputMask';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('InputMask', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<InputMask />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders controlled value in the native input', () => {
    renderWithProvider(
      <InputMask
        label="SSN"
        mask="___-__-____"
        value="123-45-6789"
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('textbox')).toHaveValue('123-45-6789');
  });

  it('fires onChange with the string value when user types', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <InputMask
        label="SSN"
        mask="___-__-____"
        value=""
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '123' },
    });
    expect(handleChange).toHaveBeenCalledWith('123');
  });

  it('renders label text and links it to the input via htmlFor/id', () => {
    renderWithProvider(
      <InputMask label="SSN" mask="___-__-____" value="" onChange={() => {}} />
    );
    const label = screen.getByText('SSN');
    const input = screen.getByRole('textbox');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', input.id);
  });

  it('mask prop appears as placeholder on the input', () => {
    renderWithProvider(
      <InputMask label="SSN" mask="___-__-____" value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute(
      'placeholder',
      '___-__-____'
    );
  });

  it('reportValidity returns false and shows error when required and empty', () => {
    const ref = createRef<InputMaskHandle>();
    renderWithProvider(
      <InputMask
        ref={ref}
        required
        label="SSN"
        mask="___-__-____"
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
    const ref = createRef<InputMaskHandle>();
    renderWithProvider(
      <InputMask
        ref={ref}
        required
        label="SSN"
        mask="___-__-____"
        value="123-45-6789"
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
    const ref = createRef<InputMaskHandle>();
    renderWithProvider(
      <InputMask
        ref={ref}
        required
        label="SSN"
        mask="___-__-____"
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Enter a valid SSN');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid SSN');
  });

  it('checkValidity returns false when required and empty', () => {
    const ref = createRef<InputMaskHandle>();
    renderWithProvider(
      <InputMask
        ref={ref}
        required
        label="SSN"
        mask="___-__-____"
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
    const ref = createRef<InputMaskHandle>();
    renderWithProvider(
      <InputMask
        ref={ref}
        required
        label="SSN"
        mask="___-__-____"
        value="123-45-6789"
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('disabled prop makes the native input disabled', () => {
    renderWithProvider(
      <InputMask label="SSN" disabled value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<InputMaskHandle>();
    renderWithProvider(
      <InputMask
        ref={ref}
        required
        label="SSN"
        mask="___-__-____"
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <InputMask
        label="SSN"
        mask="___-__-____"
        value="123-45-6789"
        onChange={() => {}}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── SC 3.3.2: format instruction must be persistently visible ──────────────
  it('[A11Y-5] renders persistent helpText when provided', () => {
    renderWithProvider(
      <InputMask
        label="SSN"
        mask="___-__-____"
        helpText="Format: 123-45-6789"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Format: 123-45-6789')).toBeInTheDocument();
  });

  it('[A11Y-5] input aria-describedby includes the hint id when helpText is provided', () => {
    renderWithProvider(
      <InputMask
        label="SSN"
        mask="___-__-____"
        helpText="Format: 123-45-6789"
        value=""
        onChange={() => {}}
      />
    );
    const input = screen.getByRole('textbox');
    const hint = screen.getByText('Format: 123-45-6789');
    expect(input.getAttribute('aria-describedby')).toContain(hint.id);
  });

  // ── Mask formatting applied on input ──────────────────────────────────────
  // The component must apply the mask pattern on every keystroke so that
  // onChange receives the formatted value. Digits replace _ placeholders;
  // separator characters (-, /, space) are inserted automatically.
  // Without this, the LWC host receives raw digits and the field never
  // displays the formatted value to the user.

  it('[MASK-1] onChange receives formatted value matching mask pattern for SSN', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <InputMask
        label="SSN"
        mask="___-__-____"
        value=""
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '123456789' },
    });
    expect(handleChange).toHaveBeenCalledWith('123-45-6789');
  });

  it('[MASK-1] onChange receives formatted value for phone mask', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <InputMask
        label="Phone"
        mask="(___) ___-____"
        value=""
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '8005551234' },
    });
    expect(handleChange).toHaveBeenCalledWith('(800) 555-1234');
  });

  it('[MASK-1] partial input produces partial formatted value', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <InputMask
        label="SSN"
        mask="___-__-____"
        value=""
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '123' },
    });
    expect(handleChange).toHaveBeenCalledWith('123');
  });

  it('[MASK-1] non-digit characters in raw input are stripped before masking', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <InputMask
        label="SSN"
        mask="___-__-____"
        value=""
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '123-45-6789' }, // already formatted — digits should be re-extracted
    });
    expect(handleChange).toHaveBeenCalledWith('123-45-6789');
  });

  it('[A11Y-5] has no axe violations when helpText is provided', async () => {
    const { container } = renderWithProvider(
      <InputMask
        label="SSN"
        mask="___-__-____"
        helpText="Format: 123-45-6789"
        value=""
        onChange={() => {}}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on the input when required=true', () => {
    render(<InputMask label="SSN" fieldName="ssn" value="" onChange={() => {}} required />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    render(<InputMask label="SSN" fieldName="ssn" value="" onChange={() => {}} />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-required');
  });
});
