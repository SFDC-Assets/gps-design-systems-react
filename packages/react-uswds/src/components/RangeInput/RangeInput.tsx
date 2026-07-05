/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import {
  useState,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
} from 'react';
import { generateId } from '../../utils/formUtils';
import { useI18n } from '../../hooks/useI18n';

export interface RangeInputHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface RangeInputProps {
  fieldName?: string;
  label?: string;
  min?: number | string;
  max?: number | string;
  step?: number | string;
  textUnit?: string;
  required?: boolean;
  disabled?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export const RangeInput = forwardRef<RangeInputHandle, RangeInputProps>(
  function RangeInput(
    {
      fieldName = '',
      label = '',
      min = 0,
      max = 100,
      step = 1,
      textUnit = '',
      required = false,
      disabled = false,
      value: valueProp = '0',
      onChange,
      onBlur,
    },
    ref
  ) {
    const { t } = useI18n();
    const [uid] = useState(() => generateId('usgov-range'));
    const inputId = `${uid}-input`;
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

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
      setErrorMessage('');
      onChange?.(event.target.value);
    }

    function handleBlur() {
      const valid = !required || !!valueProp;
      setErrorMessage(valid ? '' : customValidity || t('validation.required'));
      onBlur?.();
    }

    const ariaValueText = textUnit ? `${valueProp} ${textUnit}` : undefined;
    const hasError = !!errorMessage;

    return (
      <>
        {label && (
          <label className="usa-label" htmlFor={inputId}>
            {label}
          </label>
        )}
        {errorMessage && (
          <span className="usa-error-message" id={errorId} role="alert">
            {errorMessage}
          </span>
        )}
        <input
          id={inputId}
          className="usa-range"
          type="range"
          name={fieldName}
          min={min}
          max={max}
          step={step}
          value={valueProp}
          disabled={disabled}
          aria-valuetext={ariaValueText}
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={errorMessage ? errorId : undefined}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <span className="usa-range__value" aria-hidden="true">
          {valueProp}
        </span>
      </>
    );
  }
);
