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
  InputPrefixSuffix,
  type InputPrefixSuffixHandle,
} from '../InputPrefixSuffix';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('InputPrefixSuffix', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<InputPrefixSuffix ariaLabel="Amount" />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders controlled value in the native input', () => {
    renderWithProvider(
      <InputPrefixSuffix
        ariaLabel="Amount"
        prefix="$"
        value="100"
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('textbox')).toHaveValue('100');
  });

  it('fires onChange with the string value when user types', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <InputPrefixSuffix
        ariaLabel="Amount"
        prefix="$"
        value=""
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: '50' },
    });
    expect(handleChange).toHaveBeenCalledWith('50');
  });

  it('renders prefix text', () => {
    renderWithProvider(
      <InputPrefixSuffix
        ariaLabel="Amount"
        prefix="$"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByText('$')).toBeInTheDocument();
  });

  it('renders suffix text', () => {
    renderWithProvider(
      <InputPrefixSuffix
        ariaLabel="Weight"
        suffix="lbs"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByText('lbs')).toBeInTheDocument();
  });

  it('ariaLabel prop sets aria-label on the native input', () => {
    renderWithProvider(
      <InputPrefixSuffix
        ariaLabel="Dollar amount"
        prefix="$"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute(
      'aria-label',
      'Dollar amount'
    );
  });

  it('reportValidity returns false and shows error when required and empty', () => {
    const ref = createRef<InputPrefixSuffixHandle>();
    renderWithProvider(
      <InputPrefixSuffix
        ref={ref}
        required
        ariaLabel="Amount"
        prefix="$"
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
    const ref = createRef<InputPrefixSuffixHandle>();
    renderWithProvider(
      <InputPrefixSuffix
        ref={ref}
        required
        ariaLabel="Amount"
        prefix="$"
        value="100"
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
    const ref = createRef<InputPrefixSuffixHandle>();
    renderWithProvider(
      <InputPrefixSuffix
        ref={ref}
        required
        ariaLabel="Amount"
        prefix="$"
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Please enter an amount');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter an amount'
    );
  });

  it('checkValidity returns false when required and empty', () => {
    const ref = createRef<InputPrefixSuffixHandle>();
    renderWithProvider(
      <InputPrefixSuffix
        ref={ref}
        required
        ariaLabel="Amount"
        prefix="$"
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
    const ref = createRef<InputPrefixSuffixHandle>();
    renderWithProvider(
      <InputPrefixSuffix
        ref={ref}
        required
        ariaLabel="Amount"
        prefix="$"
        value="100"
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
      <InputPrefixSuffix
        ariaLabel="Amount"
        disabled
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<InputPrefixSuffixHandle>();
    renderWithProvider(
      <InputPrefixSuffix
        ref={ref}
        required
        ariaLabel="Amount"
        prefix="$"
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
      <InputPrefixSuffix
        ariaLabel="Dollar amount"
        prefix="$"
        value="100"
        onChange={() => {}}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── USWDS B8-1: component must render a visible <label> element ───────────
  // USWDS twig mandates a <label for="..."> on every input. The current
  // component only supports ariaLabel (aria-label on the input) which is
  // acceptable for AT but deprives sighted users of a clickable label.
  // Adding a label prop that renders <label> is required for full spec conformance.
  // Ref: packages/usa-input-prefix-suffix/src/usa-input-prefix.twig

  it('[B8-1] renders a visible <label> element when label prop is provided', () => {
    renderWithProvider(
      <InputPrefixSuffix label="Dollar amount" prefix="$" value="" onChange={() => {}} />
    );
    expect(screen.getByText('Dollar amount')).toBeInTheDocument();
    const labelEl = document.querySelector('label');
    expect(labelEl).toBeInTheDocument();
  });

  it('[B8-1] label is linked to the input via htmlFor/id', () => {
    renderWithProvider(
      <InputPrefixSuffix label="Dollar amount" prefix="$" value="" onChange={() => {}} />
    );
    const labelEl = document.querySelector('label')!;
    const input = screen.getByRole('textbox');
    expect(labelEl.htmlFor).toBe(input.id);
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on the input when required=true', () => {
    render(<InputPrefixSuffix label="Amount" fieldName="amount" value="" onChange={() => {}} required />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    render(<InputPrefixSuffix label="Amount" fieldName="amount" value="" onChange={() => {}} />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-required');
  });
});
