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

export interface TextareaHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface TextareaProps {
  fieldName?: string;
  label?: string;
  helpText?: string;
  /**
   * Avoid using placeholder as a substitute for a visible label or hint text.
   * USWDS guidance: placeholder text disappears on focus and is not a reliable
   * replacement for a `label`. Use `helpText` for persistent guidance instead.
   */
  placeholder?: string;
  rows?: number | string;
  cols?: number | string;
  maxLength?: number | string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export const Textarea = forwardRef<TextareaHandle, TextareaProps>(
  function Textarea(
    {
      fieldName = '',
      label = '',
      helpText = '',
      placeholder = '',
      rows = 4,
      cols,
      maxLength,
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
        setErrorMessage(
          valid ? '' : customValidity || t('validation.required')
        );
        return valid;
      },
      setCustomValidity(message: string) {
        setCustomValidityState(message);
      },
    }));

    function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
      setErrorMessage('');
      onChange?.(event.target.value);
    }

    function handleBlur() {
      const valid = !required || !!valueProp;
      setErrorMessage(valid ? '' : customValidity || t('validation.required'));
      onBlur?.();
    }

    const hasError = !!(errorMessage || invalid);
    const textareaClass = hasError
      ? 'usa-textarea usa-input--error'
      : 'usa-textarea';
    const ariaDescribedBy =
      computeAriaDescribedBy(helpText, errorMessage, hintId, errorId) ??
      undefined;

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
        <textarea
          id={inputId}
          className={textareaClass}
          name={fieldName}
          value={valueProp}
          placeholder={placeholder}
          rows={rows !== undefined ? Number(rows) : undefined}
          cols={cols !== undefined ? Number(cols) : undefined}
          maxLength={maxLength !== undefined ? Number(maxLength) : undefined}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-required={required ? 'true' : undefined}
          aria-describedby={ariaDescribedBy}
          aria-invalid={hasError ? 'true' : 'false'}
          onChange={handleChange}
          onBlur={handleBlur}
        />
      </>
    );
  }
);
