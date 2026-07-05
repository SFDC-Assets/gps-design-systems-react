/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import {
  useState,
  useId,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
} from 'react';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export interface MemorableDateValue {
  month: string;
  day: string;
  year: string;
}

export interface MemorableDateHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface MemorableDateProps {
  fieldName?: string;
  legend?: string;
  helpText?: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  /** { month: "1"–"12", day: "1"–"31", year: "YYYY" } */
  value?: MemorableDateValue;
  onChange?: (value: MemorableDateValue) => void;
  onBlur?: () => void;
}

export const MemorableDate = forwardRef<
  MemorableDateHandle,
  MemorableDateProps
>(function MemorableDate(
  {
    fieldName = '',
    legend = '',
    helpText = '',
    required = false,
    disabled = false,
    invalid = false,
    value: valueProp = { month: '', day: '', year: '' },
    onChange,
    onBlur,
  },
  ref
) {
  const reactId = useId();
  const uid = reactId.replace(/:/g, '');
  const hintId = `${uid}-hint`;
  const monthId = `${uid}-month`;
  const dayId = `${uid}-day`;
  const yearId = `${uid}-year`;
  const errorId = `${uid}-error`;

  const [errorMessage, setErrorMessage] = useState('');
  const [customValidity, setCustomValidityState] = useState('');

  useImperativeHandle(ref, () => ({
    checkValidity() {
      return (
        !required || (!!valueProp.month && !!valueProp.day && !!valueProp.year)
      );
    },
    reportValidity() {
      const valid =
        !required || (!!valueProp.month && !!valueProp.day && !!valueProp.year);
      setErrorMessage(
        valid ? '' : customValidity || 'Please complete the date.'
      );
      return valid;
    },
    setCustomValidity(message: string) {
      setCustomValidityState(message);
    },
  }));

  function handleMonthChange(event: ChangeEvent<HTMLSelectElement>) {
    setErrorMessage('');
    onChange?.({ ...valueProp, month: event.target.value });
  }

  function handleDayChange(event: ChangeEvent<HTMLInputElement>) {
    setErrorMessage('');
    onChange?.({ ...valueProp, day: event.target.value });
  }

  function handleYearChange(event: ChangeEvent<HTMLInputElement>) {
    setErrorMessage('');
    onChange?.({ ...valueProp, year: event.target.value });
  }

  function handleBlur() {
    const valid =
      !required || (!!valueProp.month && !!valueProp.day && !!valueProp.year);
    if (!valid) {
      setErrorMessage(customValidity || 'Please complete the date.');
    }
    onBlur?.();
  }

  const hasError = !!(errorMessage || invalid);

  const legendClass = hasError ? 'usa-legend usa-legend--error' : 'usa-legend';

  const ariaDescribedBy =
    [helpText ? hintId : '', errorMessage ? errorId : '']
      .filter(Boolean)
      .join(' ') || undefined;

  return (
    <fieldset className="usa-fieldset">
      {legend && <legend className={legendClass}>{legend}</legend>}
      {helpText && (
        <span className="usa-hint" id={hintId}>
          {helpText}
        </span>
      )}
      {errorMessage && (
        <div className="usa-error-message" id={errorId} role="alert">
          {errorMessage}
        </div>
      )}

      <div className="usa-memorable-date">
        {/* Month */}
        <div className="usa-form-group usa-form-group--month usa-form-group--select">
          <label className="usa-label" htmlFor={monthId}>
            Month
          </label>
          <select
            id={monthId}
            className="usa-select"
            name={fieldName ? `${fieldName}-month` : monthId}
            disabled={disabled}
            aria-required={required ? 'true' : undefined}
            aria-describedby={ariaDescribedBy}
            aria-invalid={hasError ? 'true' : 'false'}
            value={valueProp.month}
            onChange={handleMonthChange}
            onBlur={handleBlur}
          >
            <option value="">- Select -</option>
            {MONTHS.map((name, i) => (
              <option key={i + 1} value={String(i + 1)}>
                {name}
              </option>
            ))}
          </select>
        </div>

        {/* Day */}
        <div className="usa-form-group usa-form-group--day">
          <label className="usa-label" htmlFor={dayId}>
            Day
          </label>
          <input
            id={dayId}
            className="usa-input"
            type="text"
            name={fieldName ? `${fieldName}-day` : dayId}
            maxLength={2}
            pattern="[0-9]*"
            inputMode="numeric"
            disabled={disabled}
            aria-required={required ? 'true' : undefined}
            aria-describedby={ariaDescribedBy}
            aria-invalid={hasError ? 'true' : 'false'}
            value={valueProp.day}
            onChange={handleDayChange}
            onBlur={handleBlur}
          />
        </div>

        {/* Year */}
        <div className="usa-form-group usa-form-group--year">
          <label className="usa-label" htmlFor={yearId}>
            Year
          </label>
          <input
            id={yearId}
            className="usa-input"
            type="text"
            name={fieldName ? `${fieldName}-year` : yearId}
            minLength={4}
            maxLength={4}
            pattern="[0-9]*"
            inputMode="numeric"
            disabled={disabled}
            aria-required={required ? 'true' : undefined}
            aria-describedby={ariaDescribedBy}
            aria-invalid={hasError ? 'true' : 'false'}
            value={valueProp.year}
            onChange={handleYearChange}
            onBlur={handleBlur}
          />
        </div>
      </div>
    </fieldset>
  );
});
