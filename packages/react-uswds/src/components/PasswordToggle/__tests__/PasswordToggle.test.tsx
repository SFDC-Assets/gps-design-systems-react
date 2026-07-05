/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { PasswordToggle, type PasswordToggleHandle } from '../PasswordToggle';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('PasswordToggle', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<PasswordToggle />);
    // password input — query by label default "Password"
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
  });

  it('renders with password type by default', () => {
    renderWithProvider(
      <PasswordToggle label="Password" value="" onChange={() => {}} />
    );
    expect(screen.getByLabelText('Password')).toHaveAttribute(
      'type',
      'password'
    );
  });

  it('renders controlled value in the native input', () => {
    renderWithProvider(
      <PasswordToggle label="Password" value="secret" onChange={() => {}} />
    );
    expect(screen.getByLabelText('Password')).toHaveValue('secret');
  });

  it('fires onChange with the string value when user types', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <PasswordToggle label="Password" value="" onChange={handleChange} />
    );
    fireEvent.change(screen.getByLabelText('Password'), {
      target: { value: 'newpass' },
    });
    expect(handleChange).toHaveBeenCalledWith('newpass');
  });

  it('renders label text and links it to the input via htmlFor/id', () => {
    renderWithProvider(
      <PasswordToggle label="New password" value="" onChange={() => {}} />
    );
    const label = screen.getByText('New password');
    const input = screen.getByLabelText('New password');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', input.id);
  });

  it('toggle button changes input type from password to text', () => {
    renderWithProvider(
      <PasswordToggle label="Password" value="" onChange={() => {}} />
    );
    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('type', 'password');
    fireEvent.click(screen.getByText('Show password'));
    expect(input).toHaveAttribute('type', 'text');
  });

  it('toggle button changes input type back to password on second click', () => {
    renderWithProvider(
      <PasswordToggle label="Password" value="" onChange={() => {}} />
    );
    const input = screen.getByLabelText('Password');
    fireEvent.click(screen.getByText('Show password'));
    expect(input).toHaveAttribute('type', 'text');
    fireEvent.click(screen.getByText('Hide password'));
    expect(input).toHaveAttribute('type', 'password');
  });

  it('toggle button shows custom showText/hideText', () => {
    renderWithProvider(
      <PasswordToggle
        label="Password"
        showText="Reveal"
        hideText="Conceal"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Reveal')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Reveal'));
    expect(screen.getByText('Conceal')).toBeInTheDocument();
  });

  it('reportValidity returns false and shows error when required and empty', () => {
    const ref = createRef<PasswordToggleHandle>();
    renderWithProvider(
      <PasswordToggle
        ref={ref}
        required
        label="Password"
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
    const ref = createRef<PasswordToggleHandle>();
    renderWithProvider(
      <PasswordToggle
        ref={ref}
        required
        label="Password"
        value="secret"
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
    const ref = createRef<PasswordToggleHandle>();
    renderWithProvider(
      <PasswordToggle
        ref={ref}
        required
        label="Password"
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Password is required');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Password is required');
  });

  it('checkValidity returns false when required and empty', () => {
    const ref = createRef<PasswordToggleHandle>();
    renderWithProvider(
      <PasswordToggle
        ref={ref}
        required
        label="Password"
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
    const ref = createRef<PasswordToggleHandle>();
    renderWithProvider(
      <PasswordToggle
        ref={ref}
        required
        label="Password"
        value="secret"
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
      <PasswordToggle label="Password" disabled value="" onChange={() => {}} />
    );
    expect(screen.getByLabelText('Password')).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<PasswordToggleHandle>();
    renderWithProvider(
      <PasswordToggle
        ref={ref}
        required
        label="Password"
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByLabelText('Password')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <PasswordToggle label="Password" value="secret" onChange={() => {}} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── WCAG 3.3.8 Accessible Authentication (HIGH-02) ────────────────────────
  // WCAG 3.3.8: provide autocomplete attributes so password managers and AT can
  // autofill — eliminates the cognitive transcription task that blocks users
  // with cognitive disabilities. "current-password" is the correct value for
  // login forms; "new-password" for registration/change-password forms.

  it('[HIGH-02] input has default autoComplete="current-password"', () => {
    renderWithProvider(
      <PasswordToggle label="Password" value="" onChange={() => {}} />
    );
    expect(screen.getByLabelText('Password')).toHaveAttribute(
      'autocomplete',
      'current-password'
    );
  });

  it('[HIGH-02] autoComplete prop is forwarded to the native input', () => {
    renderWithProvider(
      <PasswordToggle
        label="New password"
        value=""
        onChange={() => {}}
        autoComplete="new-password"
      />
    );
    expect(screen.getByLabelText('New password')).toHaveAttribute(
      'autocomplete',
      'new-password'
    );
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on the input when required=true', () => {
    render(<PasswordToggle label="Password" fieldName="pw" value="" onChange={() => {}} required />);
    expect(document.querySelector('input[type="password"]')).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    render(<PasswordToggle label="Password" fieldName="pw" value="" onChange={() => {}} />);
    expect(document.querySelector('input[type="password"]')).not.toHaveAttribute('aria-required');
  });
});
