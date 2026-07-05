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
import { useI18n } from '../../hooks/useI18n';

export interface InputMaskHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface InputMaskProps {
  fieldName?: string;
  label?: string;
  /** The mask pattern, shown as placeholder */
  mask?: string;
  /** Persistent hint text describing the expected format (SC 3.3.2). */
  helpText?: string;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
  maxLength?: number | string;
  minLength?: number | string;
  pattern?: string;
  autoComplete?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export const InputMask = forwardRef<InputMaskHandle, InputMaskProps>(
  function InputMask(
    {
      fieldName = '',
      label = '',
      mask = '',
      helpText = '',
      type = 'text',
      inputMode,
      maxLength,
      minLength,
      pattern,
      autoComplete,
      required = false,
      disabled = false,
      readOnly = false,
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
        setErrorMessage(
          valid ? '' : customValidity || t('validation.required')
        );
        return valid;
      },
      setCustomValidity(message: string) {
        setCustomValidityState(message);
      },
    }));

    function applyMask(raw: string): string {
      if (!mask) return raw;
      // Extract only digits from the raw input (stripping any previously-inserted separators)
      const digits = raw.replace(/\D/g, '');
      let digitIndex = 0;
      let result = '';
      for (let i = 0; i < mask.length; i++) {
        if (digitIndex >= digits.length) break;
        if (mask[i] === '_') {
          result += digits[digitIndex++];
        } else {
          result += mask[i];
        }
      }
      return result;
    }

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
      setErrorMessage('');
      onChange?.(applyMask(event.target.value));
    }

    function handleBlur() {
      const valid = !required || !!valueProp;
      setErrorMessage(valid ? '' : customValidity || t('validation.required'));
      onBlur?.();
    }

    const hasError = !!errorMessage;
    const inputClass = [
      'usa-input',
      'usa-masked',
      hasError ? 'usa-input--error' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const describedByIds = [
      helpText ? hintId : '',
      hasError ? errorId : '',
    ].filter(Boolean);
    const ariaDescribedBy = describedByIds.length ? describedByIds.join(' ') : undefined;

    return (
      <>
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
          className={inputClass}
          id={inputId}
          name={fieldName}
          type={type}
          value={valueProp}
          placeholder={mask || undefined}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-required={required ? 'true' : undefined}
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={ariaDescribedBy}
          inputMode={inputMode}
          maxLength={maxLength !== undefined ? Number(maxLength) : undefined}
          minLength={minLength !== undefined ? Number(minLength) : undefined}
          pattern={pattern}
          autoComplete={autoComplete}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </>
    );
  }
);
