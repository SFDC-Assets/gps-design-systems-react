/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import {
  useState,
  useId,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
} from 'react';
import { computeAriaDescribedBy } from '../../utils/formUtils';
import { useI18n } from '../../hooks/useI18n';

export interface InputHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface InputProps {
  fieldName?: string;
  label?: string;
  helpText?: string;
  type?: string;
  /**
   * Avoid using placeholder as a substitute for a visible label or hint text.
   * USWDS guidance: placeholder text disappears on focus and is not a reliable
   * replacement for a `label`. Use `helpText` for persistent guidance instead.
   */
  placeholder?: string;
  maxLength?: string | number;
  minLength?: string | number;
  pattern?: string;
  autoComplete?: string;
  inputMode?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export const Input = forwardRef<InputHandle, InputProps>(function Input(
  {
    fieldName = '',
    label = '',
    helpText = '',
    type = 'text',
    placeholder = '',
    maxLength,
    minLength,
    pattern,
    autoComplete,
    inputMode,
    required = false,
    disabled = false,
    readOnly = false,
    invalid = false,
    value: valueProp = '',
    onChange,
    onBlur,
  },
  ref
) {
  const { t } = useI18n();
  const reactId = useId();
  const uid = reactId.replace(/:/g, '');
  const inputId = `${uid}-input`;
  const hintId = `${uid}-hint`;
  const errorId = `${uid}-error`;

  const [errorMessage, setErrorMessage] = useState('');
  const [customValidity, setCustomValidityState] = useState('');

  useImperativeHandle(ref, () => ({
    checkValidity() {
      return !required || !!valueProp;
    },
    reportValidity() {
      const valid = !required || !!valueProp;
      setErrorMessage(valid ? '' : customValidity || t('validation.required'));
      return valid;
    },
    setCustomValidity(message: string) {
      setCustomValidityState(message);
    },
  }));

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value;
    setErrorMessage('');
    onChange?.(value);
  }

  function handleBlur() {
    const valid = !required || !!valueProp;
    setErrorMessage(valid ? '' : customValidity || t('validation.required'));
    onBlur?.();
  }

  const hasError = !!(errorMessage || invalid);
  const inputClass = hasError ? 'usa-input usa-input--error' : 'usa-input';
  const ariaDescribedBy =
    computeAriaDescribedBy(helpText, errorMessage, hintId, errorId) ??
    undefined;

  return (
    <div className={`usa-form-group${hasError ? ' usa-form-group--error' : ''}`}>
      {label && (
        <label className="usa-label" htmlFor={inputId}>
          {label}
        </label>
      )}
      {helpText && (
        <div className="usa-hint" id={hintId}>
          {helpText}
        </div>
      )}
      {errorMessage && (
        <span className="usa-error-message" id={errorId} role="alert">
          {errorMessage}
        </span>
      )}
      <input
        id={inputId}
        className={inputClass}
        type={type}
        name={fieldName}
        value={valueProp}
        placeholder={placeholder}
        maxLength={maxLength !== undefined ? Number(maxLength) : undefined}
        minLength={minLength !== undefined ? Number(minLength) : undefined}
        pattern={pattern}
        autoComplete={autoComplete}
        inputMode={
          inputMode as React.HTMLAttributes<HTMLInputElement>['inputMode']
        }
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        aria-required={required ? 'true' : undefined}
        aria-describedby={ariaDescribedBy}
        aria-invalid={hasError ? 'true' : 'false'}
        onChange={handleChange}
        onBlur={handleBlur}
      />
    </div>
  );
});
