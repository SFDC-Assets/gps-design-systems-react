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
import {
  computeAriaDescribedBy,
  parseOptionsJson,
  decorateOptions,
  type OptionItem,
} from '../../utils/formUtils';
import { useI18n } from '../../hooks/useI18n';

export interface SelectHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface SelectProps {
  fieldName?: string;
  label?: string;
  helpText?: string;
  options?: string | OptionItem[];
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export const Select = forwardRef<SelectHandle, SelectProps>(function Select(
  {
    fieldName = '',
    label = '',
    helpText = '',
    options: optionsProp = '[]',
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
  const hintId = `${uid}-hint`;
  const errorId = `${uid}-error`;

  const [errorMessage, setErrorMessage] = useState('');
  const [customValidity, setCustomValidityState] = useState('');

  const parsedOptions = decorateOptions(
    parseOptionsJson(optionsProp),
    valueProp
  );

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

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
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
  const selectClass = hasError ? 'usa-select usa-input--error' : 'usa-select';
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
      <select
        id={inputId}
        className={selectClass}
        name={fieldName}
        disabled={disabled}
        required={required}
        aria-required={required ? 'true' : undefined}
        value={valueProp}
        aria-describedby={ariaDescribedBy}
        aria-invalid={hasError ? 'true' : 'false'}
        onChange={handleChange}
        onBlur={handleBlur}
      >
        {parsedOptions.map((opt) => (
          <option key={opt.key} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
});
