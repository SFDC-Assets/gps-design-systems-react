/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Textarea, type TextareaHandle } from '../Textarea';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('Textarea', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<Textarea />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders controlled value in the native textarea', () => {
    renderWithProvider(
      <Textarea label="Comments" value="hello" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveValue('hello');
  });

  it('fires onChange with the string value when user types', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <Textarea label="Comments" value="" onChange={handleChange} />
    );
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'new text' },
    });
    expect(handleChange).toHaveBeenCalledWith('new text');
  });

  it('renders label text and links it to the textarea via htmlFor/id', () => {
    renderWithProvider(
      <Textarea label="Comments" value="" onChange={() => {}} />
    );
    const label = screen.getByText('Comments');
    const textarea = screen.getByRole('textbox');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', textarea.id);
  });

  it('renders helpText and sets aria-describedby on the textarea', () => {
    renderWithProvider(
      <Textarea
        label="Comments"
        helpText="Enter your comments here"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Enter your comments here')).toBeInTheDocument();
    const textarea = screen.getByRole('textbox');
    const hint = screen.getByText('Enter your comments here');
    expect(textarea).toHaveAttribute('aria-describedby');
    expect(textarea.getAttribute('aria-describedby')).toContain(hint.id);
  });

  it('reportValidity returns false and shows error when required and empty', () => {
    const ref = createRef<TextareaHandle>();
    renderWithProvider(
      <Textarea
        ref={ref}
        required
        label="Comments"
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
    const ref = createRef<TextareaHandle>();
    renderWithProvider(
      <Textarea
        ref={ref}
        required
        label="Comments"
        value="some text"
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
    const ref = createRef<TextareaHandle>();
    renderWithProvider(
      <Textarea
        ref={ref}
        required
        label="Comments"
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Please enter a comment');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Please enter a comment'
    );
  });

  it('checkValidity returns false when required and empty', () => {
    const ref = createRef<TextareaHandle>();
    renderWithProvider(
      <Textarea
        ref={ref}
        required
        label="Comments"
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
    const ref = createRef<TextareaHandle>();
    renderWithProvider(
      <Textarea
        ref={ref}
        required
        label="Comments"
        value="text"
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('disabled prop makes the native textarea disabled', () => {
    renderWithProvider(
      <Textarea label="Comments" disabled value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<TextareaHandle>();
    renderWithProvider(
      <Textarea
        ref={ref}
        required
        label="Comments"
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
      <Textarea label="Comments" value="some text" onChange={() => {}} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  it('rows prop defaults to 4 when not specified', () => {
    renderWithProvider(<Textarea />);
    expect(screen.getByRole('textbox')).toHaveAttribute('rows', '4');
  });

  it('rows prop passes through to the native textarea', () => {
    renderWithProvider(
      <Textarea label="Comments" rows={10} value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('rows', '10');
  });

  it('cols prop passes through to the native textarea', () => {
    renderWithProvider(
      <Textarea label="Comments" cols={50} value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('cols', '50');
  });

  it('maxLength prop passes through to the native textarea', () => {
    renderWithProvider(
      <Textarea label="Comments" maxLength={200} value="" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('maxlength', '200');
  });

  it('placeholder prop passes through to the native textarea', () => {
    renderWithProvider(
      <Textarea
        label="Comments"
        placeholder="Type here"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute(
      'placeholder',
      'Type here'
    );
  });

  it('readOnly prop makes the native textarea read-only', () => {
    renderWithProvider(
      <Textarea label="Comments" readOnly value="fixed" onChange={() => {}} />
    );
    expect(screen.getByRole('textbox')).toHaveAttribute('readonly');
  });

  it('onBlur callback is called when the textarea loses focus', () => {
    const handleBlur = vi.fn();
    renderWithProvider(
      <Textarea
        label="Comments"
        onBlur={handleBlur}
        value=""
        onChange={() => {}}
      />
    );
    fireEvent.blur(screen.getByRole('textbox'));
    expect(handleBlur).toHaveBeenCalledTimes(1);
  });

  it('blurring when required and empty shows error', () => {
    renderWithProvider(
      <Textarea label="Comments" required value="" onChange={() => {}} />
    );
    fireEvent.blur(screen.getByRole('textbox'));
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('invalid prop alone adds error class usa-input--error to the textarea element', () => {
    renderWithProvider(<Textarea label="X" invalid />);
    expect(screen.getByRole('textbox')).toHaveClass('usa-input--error');
  });

  // ── SC 4.1.2(i): label must not render when label prop is empty ────────────
  it('[A11Y-6] does not render an empty <label> when label prop is omitted', () => {
    renderWithProvider(<Textarea value="" onChange={() => {}} />);
    const labels = document.querySelectorAll('label');
    labels.forEach((l) => {
      expect(l.textContent!.trim()).not.toBe('');
    });
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on the textarea when required=true', () => {
    render(<Textarea label="Notes" fieldName="notes" value="" onChange={() => {}} required />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    render(<Textarea label="Notes" fieldName="notes" value="" onChange={() => {}} />);
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-required');
  });
});
