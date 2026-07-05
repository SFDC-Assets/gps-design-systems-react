/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Select, type SelectHandle } from '../Select';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

const OPTIONS = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
];

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('Select', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<Select />);
    expect(screen.getByRole('combobox')).toBeInTheDocument();
  });

  it('renders controlled value in the native select', () => {
    renderWithProvider(
      <Select
        label="Fruit"
        options={OPTIONS}
        value="banana"
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('combobox')).toHaveValue('banana');
  });

  it('fires onChange with the string value when user selects an option', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <Select
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByRole('combobox'), {
      target: { value: 'apple' },
    });
    expect(handleChange).toHaveBeenCalledWith('apple');
  });

  it('renders label text and links it to the select via htmlFor/id', () => {
    renderWithProvider(
      <Select label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    const label = screen.getByText('Fruit');
    const select = screen.getByRole('combobox');
    expect(label).toBeInTheDocument();
    expect(select).toHaveAttribute('id');
    expect(label).toHaveAttribute('for', select.id);
  });

  it('renders helpText and sets aria-describedby on the select', () => {
    renderWithProvider(
      <Select
        label="Fruit"
        helpText="Choose a fruit"
        options={OPTIONS}
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Choose a fruit')).toBeInTheDocument();
    const select = screen.getByRole('combobox');
    const hint = screen.getByText('Choose a fruit');
    expect(select).toHaveAttribute('aria-describedby');
    expect(select.getAttribute('aria-describedby')).toContain(hint.id);
  });

  it('options from the options prop render as option elements', () => {
    renderWithProvider(
      <Select label="Fruit" options={OPTIONS} value="" onChange={() => {}} />
    );
    expect(screen.getByRole('option', { name: 'Apple' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Banana' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Cherry' })).toBeInTheDocument();
  });

  it('reportValidity returns false and shows error when required and empty', () => {
    const ref = createRef<SelectHandle>();
    renderWithProvider(
      <Select
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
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

  it('reportValidity returns true and shows no error when required and value present', () => {
    const ref = createRef<SelectHandle>();
    renderWithProvider(
      <Select
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
        value="apple"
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
    const ref = createRef<SelectHandle>();
    renderWithProvider(
      <Select
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Please pick a fruit');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Please pick a fruit');
  });

  it('checkValidity returns false when required and empty', () => {
    const ref = createRef<SelectHandle>();
    renderWithProvider(
      <Select
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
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
    const ref = createRef<SelectHandle>();
    renderWithProvider(
      <Select
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
        value="apple"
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
      <Select
        label="Fruit"
        options={OPTIONS}
        disabled
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('combobox')).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<SelectHandle>();
    renderWithProvider(
      <Select
        ref={ref}
        required
        label="Fruit"
        options={OPTIONS}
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
      <Select
        label="Fruit"
        options={OPTIONS}
        value="apple"
        onChange={() => {}}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── SC 4.1.2(i): label must not render when label prop is empty ────────────
  it('[A11Y-6] does not render an empty <label> when label prop is omitted', () => {
    renderWithProvider(<Select options={OPTIONS} value="" onChange={() => {}} />);
    const labels = document.querySelectorAll('label');
    labels.forEach((l) => {
      expect(l.textContent!.trim()).not.toBe('');
    });
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on the select when required=true', () => {
    render(<Select label="State" fieldName="state" options={[]} value="" onChange={() => {}} required />);
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    render(<Select label="State" fieldName="state" options={[]} value="" onChange={() => {}} />);
    expect(screen.getByRole('combobox')).not.toHaveAttribute('aria-required');
  });
});
