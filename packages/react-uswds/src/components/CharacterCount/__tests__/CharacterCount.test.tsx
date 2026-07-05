/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { CharacterCount, type CharacterCountHandle } from '../CharacterCount';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('CharacterCount', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<CharacterCount />);
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('renders controlled value in the native input', () => {
    renderWithProvider(
      <CharacterCount
        label="Bio"
        maxLength={100}
        value="hello"
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('textbox')).toHaveValue('hello');
  });

  it('fires onChange with the string value when user types', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <CharacterCount
        label="Bio"
        maxLength={100}
        value=""
        onChange={handleChange}
      />
    );
    fireEvent.change(screen.getByRole('textbox'), {
      target: { value: 'new text' },
    });
    expect(handleChange).toHaveBeenCalledWith('new text');
  });

  it('renders label text and links it to the input via htmlFor/id', () => {
    renderWithProvider(
      <CharacterCount
        label="Bio"
        maxLength={100}
        value=""
        onChange={() => {}}
      />
    );
    const label = screen.getByText('Bio');
    const input = screen.getByRole('textbox');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', input.id);
  });

  it('renders helpText', () => {
    renderWithProvider(
      <CharacterCount
        label="Bio"
        helpText="Tell us about yourself"
        maxLength={100}
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Tell us about yourself')).toBeInTheDocument();
  });

  it('shows remaining character count', () => {
    renderWithProvider(
      <CharacterCount
        label="Bio"
        maxLength={100}
        value="hello"
        onChange={() => {}}
      />
    );
    expect(screen.getAllByText('95 characters remaining')[0]).toBeInTheDocument();
  });

  it('shows over limit text when value exceeds maxLength', () => {
    renderWithProvider(
      <CharacterCount
        label="Bio"
        maxLength={5}
        value="toolongtext"
        onChange={() => {}}
      />
    );
    expect(screen.getAllByText('6 characters over limit')[0]).toBeInTheDocument();
  });

  it('reportValidity returns false and shows error when required and empty', () => {
    const ref = createRef<CharacterCountHandle>();
    renderWithProvider(
      <CharacterCount
        ref={ref}
        required
        label="Bio"
        maxLength={100}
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
    const ref = createRef<CharacterCountHandle>();
    renderWithProvider(
      <CharacterCount
        ref={ref}
        required
        label="Bio"
        maxLength={100}
        value="text"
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
    const ref = createRef<CharacterCountHandle>();
    renderWithProvider(
      <CharacterCount
        ref={ref}
        required
        label="Bio"
        maxLength={100}
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Bio is required');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Bio is required');
  });

  it('checkValidity returns false when required and empty', () => {
    const ref = createRef<CharacterCountHandle>();
    renderWithProvider(
      <CharacterCount
        ref={ref}
        required
        label="Bio"
        maxLength={100}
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
    const ref = createRef<CharacterCountHandle>();
    renderWithProvider(
      <CharacterCount
        ref={ref}
        required
        label="Bio"
        maxLength={100}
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

  it('disabled prop makes the native input disabled', () => {
    renderWithProvider(
      <CharacterCount
        label="Bio"
        maxLength={100}
        disabled
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('textbox')).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<CharacterCountHandle>();
    renderWithProvider(
      <CharacterCount
        ref={ref}
        required
        label="Bio"
        maxLength={100}
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('renders as textarea when inputType=textarea', () => {
    renderWithProvider(
      <CharacterCount
        label="Bio"
        inputType="textarea"
        maxLength={100}
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByRole('textbox').tagName).toBe('TEXTAREA');
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <CharacterCount
        label="Bio"
        maxLength={100}
        value="hello"
        onChange={() => {}}
      />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── USWDS structural conformance ────────────────────────────────────────────
  // USWDS template: usa-form-group must be a direct child of usa-character-count,
  // not a sibling. The USWDS JS initialiser looks for .usa-character-count__field
  // inside .usa-form-group inside .usa-character-count.
  // Ref: uswds3.13/packages/usa-character-count/src/usa-character-count.twig

  it('[USWDS B1] usa-form-group is nested inside usa-character-count', () => {
    renderWithProvider(
      <CharacterCount label="Bio" maxLength={100} value="" onChange={() => {}} />
    );
    const charCount = document.querySelector('.usa-character-count');
    expect(charCount).toBeInTheDocument();
    const formGroup = charCount!.querySelector('.usa-form-group');
    expect(formGroup).toBeInTheDocument();
  });

  it('[USWDS B1] usa-character-count__field is inside usa-form-group inside usa-character-count', () => {
    renderWithProvider(
      <CharacterCount label="Bio" maxLength={100} value="" onChange={() => {}} />
    );
    const charCount = document.querySelector('.usa-character-count');
    const field = charCount!.querySelector('.usa-form-group .usa-character-count__field');
    expect(field).toBeInTheDocument();
  });

  it('[USWDS B1] usa-character-count__message is a direct child of usa-character-count', () => {
    renderWithProvider(
      <CharacterCount label="Bio" maxLength={100} value="" onChange={() => {}} />
    );
    const charCount = document.querySelector('.usa-character-count')!;
    const messages = Array.from(charCount.children).filter((el) =>
      el.classList.contains('usa-character-count__message')
    );
    expect(messages.length).toBe(1);
  });

  it('[USWDS S5] initial status message uses instructional copy ("You can enter up to N characters")', () => {
    renderWithProvider(
      <CharacterCount label="Bio" maxLength={25} value="" onChange={() => {}} />
    );
    expect(
      screen.getAllByText('You can enter up to 25 characters')[0]
    ).toBeInTheDocument();
  });

  // ── Error ID in aria-describedby (WCAG 4.1.2) ────────────────────────────
  // When a validation error exists, the error message element must be included
  // in the input's aria-describedby so AT announces it on re-navigation (not
  // only on initial role=alert announcement). The character count status ID must
  // also remain present so AT always announces the count on focus.

  it('[WCAG 4.1.2] aria-describedby includes the error message id when in error state', () => {
    const ref = createRef<CharacterCountHandle>();
    renderWithProvider(
      <CharacterCount
        ref={ref}
        required
        label="Bio"
        maxLength={100}
        value=""
        onChange={() => {}}
      />
    );
    act(() => { ref.current!.reportValidity(); });
    const input = screen.getByRole('textbox');
    const describedBy = input.getAttribute('aria-describedby') ?? '';
    const errorEl = document.querySelector('.usa-error-message');
    expect(errorEl).toBeInTheDocument();
    expect(describedBy).toContain(errorEl!.id);
  });

  it('[WCAG 4.1.2] aria-describedby still contains the count status id when in error state', () => {
    const ref = createRef<CharacterCountHandle>();
    renderWithProvider(
      <CharacterCount
        ref={ref}
        required
        label="Bio"
        maxLength={100}
        value=""
        onChange={() => {}}
      />
    );
    act(() => { ref.current!.reportValidity(); });
    const input = screen.getByRole('textbox');
    const describedBy = input.getAttribute('aria-describedby') ?? '';
    const statusEl = document.querySelector('.usa-character-count__message');
    expect(statusEl).toBeInTheDocument();
    expect(describedBy).toContain(statusEl!.id);
  });

  it('[WCAG 4.1.2] aria-describedby does not include error id when no error exists', () => {
    renderWithProvider(
      <CharacterCount label="Bio" maxLength={100} value="ok" onChange={() => {}} />
    );
    const input = screen.getByRole('textbox');
    const describedBy = input.getAttribute('aria-describedby') ?? '';
    // No error element should be in the DOM
    const errorEl = document.querySelector('.usa-error-message');
    expect(errorEl).not.toBeInTheDocument();
    // aria-describedby should not contain an errorId segment
    // (it will contain hintId if helpText, and always statusId)
    expect(describedBy.split(' ')).toHaveLength(1); // statusId only, no hint, no error
  });

  // ── USWDS B4-1: dual span — visual (aria-hidden) + SR-only (aria-live) ─────
  // USWDS uses two spans: one visible with aria-hidden="true" (no flooding),
  // one usa-sr-only with aria-live="polite" for AT. A single visible aria-live
  // span double-announces on every keystroke.
  // Ref: packages/usa-character-count/src/index.js lines 74-93

  it('[B4-1] renders a visible status span with aria-hidden="true"', () => {
    renderWithProvider(
      <CharacterCount label="Bio" maxLength={100} value="" onChange={() => {}} />
    );
    const visualStatus = document.querySelector('.usa-character-count__message[aria-hidden="true"]');
    expect(visualStatus).toBeInTheDocument();
  });

  it('[B4-1] renders a separate usa-sr-only span with aria-live="polite" for AT', () => {
    renderWithProvider(
      <CharacterCount label="Bio" maxLength={100} value="" onChange={() => {}} />
    );
    const srStatus = document.querySelector('.usa-character-count__message--sr-only');
    expect(srStatus).toBeInTheDocument();
    expect(srStatus).toHaveAttribute('aria-live', 'polite');
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on the input when required=true', () => {
    render(
      <CharacterCount maxLength={100} fieldName="bio" label="Bio" value="" onChange={() => {}} required />
    );
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    render(
      <CharacterCount maxLength={100} fieldName="bio" label="Bio" value="" onChange={() => {}} />
    );
    const input = screen.getByRole('textbox');
    expect(input).not.toHaveAttribute('aria-required');
  });
});
