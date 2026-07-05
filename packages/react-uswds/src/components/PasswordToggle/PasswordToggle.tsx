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

export interface PasswordToggleHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface PasswordToggleProps {
  fieldName?: string;
  label?: string;
  showText?: string;
  hideText?: string;
  /** HTML autocomplete hint. Use "current-password" for login, "new-password" for registration. */
  autoComplete?: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export const PasswordToggle = forwardRef<
  PasswordToggleHandle,
  PasswordToggleProps
>(function PasswordToggle(
  {
    fieldName = '',
    label = 'Password',
    showText = 'Show password',
    hideText = 'Hide password',
    autoComplete = 'current-password',
    required = false,
    disabled = false,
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
  const errorId = `${uid}-error`;

  const [errorMessage, setErrorMessage] = useState('');
  const [customValidity, setCustomValidityState] = useState('');
  const [showPassword, setShowPassword] = useState(false);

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

  function handleToggle() {
    setShowPassword((prev) => !prev);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setErrorMessage('');
    onChange?.(event.target.value);
  }

  function handleBlur() {
    const valid = !required || !!valueProp;
    setErrorMessage(valid ? '' : customValidity || t('validation.required'));
    onBlur?.();
  }

  const hasError = !!(errorMessage || invalid);
  const inputClass = hasError ? 'usa-input usa-input--error' : 'usa-input';
  const ariaDescribedBy =
    computeAriaDescribedBy(undefined, errorMessage, '', errorId) ?? undefined;

  return (
    <>
      <label className="usa-label" htmlFor={inputId}>
        {label}
      </label>
      {errorMessage && (
        <span className="usa-error-message" id={errorId} role="alert">
          {errorMessage}
        </span>
      )}
      <input
        className={inputClass}
        id={inputId}
        name={fieldName}
        type={showPassword ? 'text' : 'password'}
        autoComplete={autoComplete}
        value={valueProp}
        required={required}
        aria-required={required ? 'true' : undefined}
        disabled={disabled}
        aria-invalid={hasError ? 'true' : 'false'}
        aria-describedby={ariaDescribedBy}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      <button
        type="button"
        className="usa-show-password"
        aria-controls={inputId}
        aria-pressed={showPassword ? 'true' : 'false'}
        onClick={handleToggle}
      >
        {showPassword ? hideText : showText}
      </button>
    </>
  );
});
