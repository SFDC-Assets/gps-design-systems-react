/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Checkbox, type CheckboxHandle } from '../Checkbox';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('Checkbox', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<Checkbox />);
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('renders controlled checked state', () => {
    renderWithProvider(
      <Checkbox
        label="Accept terms"
        value="terms"
        checked
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('fires onChange with { value, checked: true } when clicked', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <Checkbox
        label="Accept terms"
        value="terms"
        checked={false}
        onChange={handleChange}
      />
    );
    fireEvent.click(screen.getByRole('checkbox'));
    expect(handleChange).toHaveBeenCalledWith({
      value: 'terms',
      checked: true,
    });
  });

  it('fires onChange with checked: false when unchecking', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <Checkbox
        label="Accept terms"
        value="terms"
        checked={true}
        onChange={handleChange}
      />
    );
    fireEvent.click(screen.getByRole('checkbox'));
    expect(handleChange).toHaveBeenCalledWith({
      value: 'terms',
      checked: false,
    });
  });

  it('renders label text and links it to the checkbox via htmlFor/id', () => {
    renderWithProvider(
      <Checkbox label="Accept terms" value="terms" onChange={() => {}} />
    );
    const label = screen.getByText('Accept terms');
    const checkbox = screen.getByRole('checkbox');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', checkbox.id);
  });

  it('indeterminate prop sets the indeterminate property on the native input', () => {
    renderWithProvider(
      <Checkbox
        label="Select all"
        value="all"
        indeterminate
        onChange={() => {}}
      />
    );
    const checkbox = screen.getByRole('checkbox') as HTMLInputElement;
    expect(checkbox.indeterminate).toBe(true);
  });

  it('disabled prop makes the native checkbox disabled', () => {
    renderWithProvider(
      <Checkbox
        label="Accept terms"
        value="terms"
        disabled
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('checkbox')).toBeDisabled();
  });

  it('checkValidity always returns true', () => {
    const ref = createRef<CheckboxHandle>();
    renderWithProvider(
      <Checkbox
        ref={ref}
        label="Accept terms"
        value="terms"
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('reportValidity always returns true', () => {
    const ref = createRef<CheckboxHandle>();
    renderWithProvider(
      <Checkbox
        ref={ref}
        label="Accept terms"
        value="terms"
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(true);
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <Checkbox label="Accept terms" value="terms" onChange={() => {}} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('tile prop applies wrapper class usa-checkbox--tile', () => {
    const { container } = renderWithProvider(
      <Checkbox label="Tile option" value="tile" tile onChange={() => {}} />
    );
    expect(container.querySelector('.usa-checkbox--tile')).toBeInTheDocument();
  });

  it('tile prop applies input class usa-checkbox__input--tile', () => {
    renderWithProvider(
      <Checkbox label="Tile option" value="tile" tile onChange={() => {}} />
    );
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveClass('usa-checkbox__input--tile');
  });

  it('value prop is set on the native input element', () => {
    renderWithProvider(
      <Checkbox label="Option" value="abc" onChange={() => {}} />
    );
    expect(screen.getByRole('checkbox')).toHaveAttribute('value', 'abc');
  });

  it('fieldName prop is set as the name attribute on the native input', () => {
    renderWithProvider(
      <Checkbox
        label="Option"
        value="x"
        fieldName="myField"
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('checkbox')).toHaveAttribute('name', 'myField');
  });

  it('toggling indeterminate from true to false clears the DOM property', () => {
    const { rerender } = renderWithProvider(
      <Checkbox label="X" value="x" indeterminate onChange={() => {}} />
    );
    const cb = screen.getByRole('checkbox') as HTMLInputElement;
    expect(cb.indeterminate).toBe(true);
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <Checkbox
          label="X"
          value="x"
          indeterminate={false}
          onChange={() => {}}
        />
      </SfGpsDsUsGovProvider>
    );
    expect(cb.indeterminate).toBe(false);
  });
});
