/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Input, type InputHandle } from '../Input';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('Input', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<Input />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders controlled value in the native input', () => {
    renderWithProvider(
      <Input label="Name" value="hello" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveValue('hello');
  });

  it('fires onChange with the string value when user types', () => {
    const handleChange = vi.fn();
    renderWithProvider(<Input label="Name" value="" onChange={handleChange} />);
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'test' },
    });
    expect(handleChange).toHaveBeenCalledWith('test');
  });

  it('renders label text and links it to the input via htmlFor/id', () => {
    renderWithProvider(
      <Input label="Full name" value="" onChange={() => {}} />
    );
    const label = screen.getByText('Full name');
    const input = screen.getByRole('textbox');
    expect(label).toBeInTheDocument();
    expect(input).toHaveAttribute('id');
    expect(label).toHaveAttribute('for', input.id);
  });

  it('renders helpText and sets aria-describedby on the input', () => {
    renderWithProvider(
      <Input
        label="Name"
        helpText="Enter your full name"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Enter your full name')).toBeInTheDocument();
    const input = screen.getByRole('textbox');
    const hint = screen.getByText('Enter your full name');
    expect(input).toHaveAttribute('aria-describedby');
    expect(input.getAttribute('aria-describedby')).toContain(hint.id);
  });

  it('reportValidity returns false and shows error when required and empty', () => {
    const ref = createRef<InputHandle>();
    renderWithProvider(
      <Input ref={ref} required label="Name" value="" onChange={() => {}} />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(false);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('reportValidity returns true and shows no error when required and value present', () => {
    const ref = createRef<InputHandle>();
    renderWithProvider(
      <Input ref={ref} required label="Name" value="John" onChange={() => {}} />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(true);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('setCustomValidity followed by reportValidity shows custom message', () => {
    const ref = createRef<InputHandle>();
    renderWithProvider(
      <Input ref={ref} required label="Name" value="" onChange={() => {}} />
    );
    act(() => {
      ref.current!.setCustomValidity('Custom error message');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Custom error message');
  });

  it('checkValidity returns false when required and empty', () => {
    const ref = createRef<InputHandle>();
    renderWithProvider(
      <Input ref={ref} required label="Name" value="" onChange={() => {}} />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(false);
  });

  it('checkValidity returns true when required and value present', () => {
    const ref = createRef<InputHandle>();
    renderWithProvider(
      <Input ref={ref} required label="Name" value="John" onChange={() => {}} />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('disabled prop makes the native input disabled', () => {
    renderWithProvider(
      <Input label="Name" disabled value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<InputHandle>();
    renderWithProvider(
      <Input ref={ref} required label="Name" value="" onChange={() => {}} />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <Input label="Name" value="John" onChange={() => {}} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('type prop passes through to the native input', () => {
    renderWithProvider(
      <Input label="Email" type="email" value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
  });

  it('placeholder prop passes through to the native input', () => {
    renderWithProvider(
      <Input
        label="Name"
        placeholder="Enter name"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute(
      'placeholder',
      'Enter name'
    );
  });

  it('maxLength as number passes through to the native input', () => {
    renderWithProvider(
      <Input label="Name" maxLength={20} value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('maxlength', '20');
  });

  it('maxLength as string passes through to the native input via Number()', () => {
    renderWithProvider(
      <Input label="Name" maxLength="10" value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('maxlength', '10');
  });

  it('minLength as number passes through to the native input', () => {
    renderWithProvider(
      <Input label="Name" minLength={3} value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('minlength', '3');
  });

  it('minLength as string passes through to the native input via Number()', () => {
    renderWithProvider(
      <Input label="Name" minLength="5" value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('minlength', '5');
  });

  it('pattern prop passes through to the native input', () => {
    renderWithProvider(
      <Input label="Code" pattern="[A-Z]{3}" value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('pattern', '[A-Z]{3}');
  });

  it('autoComplete prop passes through to the native input', () => {
    renderWithProvider(
      <Input
        label="Name"
        autoComplete="given-name"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute(
      'autocomplete',
      'given-name'
    );
  });

  it('inputMode prop passes through to the native input', () => {
    renderWithProvider(
      <Input label="Phone" inputMode="numeric" value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('inputmode', 'numeric');
  });

  it('readOnly prop makes the native input read-only', () => {
    renderWithProvider(
      <Input label="Name" readOnly value="fixed" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('readonly');
  });

  it('onBlur callback is called when the input loses focus', () => {
    const handleBlur = vi.fn();
    renderWithProvider(
      <Input label="Name" onBlur={handleBlur} value="" onChange={() => {}} />
    );
    fireEvent.blur(screen.getByRole('textbox'));
    expect(handleBlur).toHaveBeenCalledTimes(1);
  });

  it('blurring when required and empty shows error', () => {
    renderWithProvider(
      <Input label="Name" required value="" onChange={() => {}} />
    );
    fireEvent.blur(screen.getByRole('textbox'));
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('invalid prop alone adds error class usa-input--error to the input element', () => {
    renderWithProvider(<Input label="X" invalid />);
    expect(screen.getByRole('textbox')).toHaveClass('usa-input--error');
  });

  // ── SC 4.1.2(i): label must not render when label prop is empty ────────────
  it('[A11Y-6] does not render an empty <label> when label prop is omitted', () => {
    renderWithProvider(<Input value="" onChange={() => {}} />);
    const labels = document.querySelectorAll('label');
    labels.forEach((l) => {
      expect(l.textContent!.trim()).not.toBe('');
    });
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on the input when required=true', () => {
    render(<Input label="Name" fieldName="name" value="" onChange={() => {}} required />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    render(<Input label="Name" fieldName="name" value="" onChange={() => {}} />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-required');
  });
});
