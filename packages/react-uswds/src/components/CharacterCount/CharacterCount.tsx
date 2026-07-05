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

export interface CharacterCountHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface CharacterCountProps {
  fieldName?: string;
  label?: string;
  helpText?: string;
  maxLength?: number | string;
  required?: boolean;
  disabled?: boolean;
  /** "textarea" renders a <textarea>; "input" (default) renders an <input> */
  inputType?: 'textarea' | 'input';
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export const CharacterCount = forwardRef<
  CharacterCountHandle,
  CharacterCountProps
>(function CharacterCount(
  {
    fieldName = '',
    label = '',
    helpText = '',
    maxLength,
    required = false,
    disabled = false,
    inputType = 'input',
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
  const statusId = `${uid}-info`;
  const errorId = `${uid}-error`;
  const hintId = `${uid}-hint`;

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

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setErrorMessage('');
    onChange?.(event.target.value);
  }

  function handleBlur() {
    const valid = !required || !!valueProp;
    setErrorMessage(valid ? '' : customValidity || t('validation.required'));
    onBlur?.();
  }

  const maxLengthNum =
    maxLength !== undefined ? parseInt(String(maxLength), 10) : NaN;
  const currentLength = valueProp.length;
  const remaining = isNaN(maxLengthNum) ? 0 : maxLengthNum - currentLength;

  function getStatusText(): string {
    if (isNaN(maxLengthNum)) return '';
    if (currentLength === 0) return t('characterCount.allowed', { count: maxLengthNum });
    if (remaining < 0) return t('characterCount.over', { count: Math.abs(remaining) });
    if (remaining === 0) return t('characterCount.zero');
    return t('characterCount.remaining', { count: remaining });
  }

  const hasError = !!errorMessage;
  const baseInputClass = `usa-character-count__field${hasError ? ' usa-input--error' : ''}`;
  const inputClass =
    inputType === 'textarea'
      ? `usa-textarea ${baseInputClass}`
      : `usa-input ${baseInputClass}`;

  // aria-describedby order: hint → error → count status
  // errorId must be included when an error exists so AT announces the error
  // when the user tabs back to the field (role=alert covers initial announcement,
  // but persistent linkage is required for re-navigation — WCAG 4.1.2).
  const describedByIds: string[] = [];
  if (helpText) describedByIds.push(hintId);
  if (errorMessage) describedByIds.push(errorId);
  describedByIds.push(statusId);
  const ariaDescribedBy = describedByIds.join(' ');

  return (
    <div className="usa-character-count">
      <div className="usa-form-group">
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
        {inputType === 'textarea' ? (
          <textarea
            className={inputClass}
            id={inputId}
            name={fieldName}
            disabled={disabled}
            required={required}
            aria-required={required ? 'true' : undefined}
            value={valueProp}
            aria-describedby={ariaDescribedBy}
            aria-invalid={hasError ? 'true' : 'false'}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        ) : (
          <input
            className={inputClass}
            id={inputId}
            name={fieldName}
            type="text"
            disabled={disabled}
            required={required}
            aria-required={required ? 'true' : undefined}
            value={valueProp}
            aria-describedby={ariaDescribedBy}
            aria-invalid={hasError ? 'true' : 'false'}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        )}
      </div>
      {/* Visual span — sighted users see this; aria-hidden prevents double-announcement */}
      <span
        className="usa-character-count__message"
        aria-hidden="true"
      >
        {getStatusText()}
      </span>
      {/* SR-only span — screen readers hear this via aria-live */}
      <span
        id={statusId}
        className="usa-character-count__message--sr-only usa-sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        {getStatusText()}
      </span>
    </div>
  );
});
