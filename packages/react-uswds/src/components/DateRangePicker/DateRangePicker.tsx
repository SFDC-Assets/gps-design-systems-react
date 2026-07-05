/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { useState, useId, useRef, useImperativeHandle, forwardRef } from 'react';
import { DatePicker, type DatePickerHandle } from '../DatePicker/DatePicker';

export interface DateRangeValue {
  start: string;
  end: string;
}

export interface DateRangePickerHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface DateRangePickerProps {
  fieldName?: string;
  label?: string;
  startLabel?: string;
  endLabel?: string;
  helpText?: string;
  minDate?: string;
  maxDate?: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  /** { start: "YYYY-MM-DD", end: "YYYY-MM-DD" } */
  value?: DateRangeValue;
  onChange?: (value: DateRangeValue, field: 'start' | 'end') => void;
  onBlur?: () => void;
}

export const DateRangePicker = forwardRef<
  DateRangePickerHandle,
  DateRangePickerProps
>(function DateRangePicker(
  {
    fieldName = '',
    label = '',
    startLabel = 'Start date',
    endLabel = 'End date',
    helpText = '',
    minDate = '',
    maxDate = '',
    required = false,
    disabled = false,
    invalid = false,
    value: valueProp = { start: '', end: '' },
    onChange,
    onBlur,
  },
  ref
) {
  const reactId = useId();
  const uid = reactId.replace(/:/g, '');
  const errorId = `${uid}-error`;

  const [errorMessage, setErrorMessage] = useState('');
  const [customValidity, setCustomValidityState] = useState('');

  const startRef = useRef<DatePickerHandle>(null);
  const endRef = useRef<DatePickerHandle>(null);

  useImperativeHandle(ref, () => ({
    checkValidity() {
      return !required || (!!valueProp.start && !!valueProp.end);
    },
    reportValidity() {
      const valid = !required || (!!valueProp.start && !!valueProp.end);
      setErrorMessage(
        valid
          ? ''
          : customValidity || 'Please provide both a start and end date.'
      );
      return valid;
    },
    setCustomValidity(message: string) {
      setCustomValidityState(message);
    },
  }));

  function handleStartChange(value: string) {
    setErrorMessage('');
    onChange?.({ start: value, end: valueProp.end }, 'start');
  }

  function handleEndChange(value: string) {
    setErrorMessage('');
    onChange?.({ start: valueProp.start, end: value }, 'end');
  }

  function handleBlur() {
    const valid = !required || (!!valueProp.start && !!valueProp.end);
    if (!valid) {
      setErrorMessage(
        customValidity || 'Please provide both a start and end date.'
      );
    }
    onBlur?.();
  }

  const hasError = !!(errorMessage || invalid);

  const inner = (
    <div className="usa-date-range-picker">
      {helpText && <div className="usa-hint">{helpText}</div>}
      {errorMessage && (
        <span className="usa-error-message" id={errorId} role="alert">
          {errorMessage}
        </span>
      )}

      <div className="usa-form-group">
        <DatePicker
          ref={startRef}
          fieldName={fieldName ? `${fieldName}-start` : ''}
          label={startLabel}
          minDate={minDate}
          maxDate={valueProp.end || maxDate}
          required={required}
          disabled={disabled}
          invalid={hasError}
          value={valueProp.start}
          onChange={handleStartChange}
          onBlur={handleBlur}
        />
      </div>

      <div className="usa-form-group">
        <DatePicker
          ref={endRef}
          fieldName={fieldName ? `${fieldName}-end` : ''}
          label={endLabel}
          minDate={valueProp.start || minDate}
          maxDate={maxDate}
          required={required}
          disabled={disabled}
          invalid={hasError}
          value={valueProp.end}
          onChange={handleEndChange}
          onBlur={handleBlur}
        />
      </div>
    </div>
  );

  return (
    <fieldset className="usa-fieldset">
      {label && <legend className="usa-legend">{label}</legend>}
      {inner}
    </fieldset>
  );
});
