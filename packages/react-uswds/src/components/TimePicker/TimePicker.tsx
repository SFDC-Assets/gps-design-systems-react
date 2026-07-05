/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import {
  useState,
  useId,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
} from 'react';
import { computeAriaDescribedBy } from '../../utils/formUtils';

// ── Helpers ───────────────────────────────────────────────────────────────────

const VALID_STEPS = [15, 30, 60];

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function formatTime12h(hours: number, minutes: number): string {
  const period = hours < 12 ? 'AM' : 'PM';
  let h = hours % 12;
  if (h === 0) h = 12;
  return `${h}:${pad2(minutes)} ${period}`;
}

interface TimeOption {
  value: string;
  label: string;
  key: number;
}

function buildTimeOptions(
  stepMinutes: number,
  minTime: string,
  maxTime: string
): TimeOption[] {
  const minMinutes = minTime ? toMinutes(minTime) : 0;
  const maxMinutes = maxTime ? toMinutes(maxTime) : 23 * 60 + 59;

  const options: TimeOption[] = [];
  let key = 0;
  for (let m = 0; m < 24 * 60; m += stepMinutes) {
    if (m < minMinutes || m > maxMinutes) continue;
    const hours = Math.floor(m / 60);
    const minutes = m % 60;
    options.push({
      value: `${pad2(hours)}:${pad2(minutes)}`,
      label: formatTime12h(hours, minutes),
      key: key++,
    });
  }
  return options;
}

// ── Component ─────────────────────────────────────────────────────────────────

export interface TimePickerHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface TimePickerProps {
  fieldName?: string;
  label?: string;
  helpText?: string;
  /** "HH:MM" 24-hour format */
  minTime?: string;
  /** "HH:MM" 24-hour format */
  maxTime?: string;
  /** Minutes between options: 15, 30, or 60. Defaults to 30. */
  step?: number | string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  /** "HH:MM" 24-hour format */
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export const TimePicker = forwardRef<TimePickerHandle, TimePickerProps>(
  function TimePicker(
    {
      fieldName = '',
      label = '',
      helpText = '',
      minTime = '',
      maxTime = '',
      step = 30,
      required = false,
      disabled = false,
      invalid = false,
      value: valueProp = '',
      onChange,
      onBlur,
    },
    ref
  ) {
    const reactId = useId();
    const uid = reactId.replace(/:/g, '');
    const inputId = `${uid}-input`;
    const hintId = `${uid}-hint`;
    const errorId = `${uid}-error`;

    const [errorMessage, setErrorMessage] = useState('');
    const [customValidity, setCustomValidityState] = useState('');

    const stepNum = VALID_STEPS.includes(Number(step)) ? Number(step) : 30;
    const timeOptions = buildTimeOptions(stepNum, minTime, maxTime);

    useImperativeHandle(ref, () => ({
      checkValidity() {
        return !required || !!valueProp;
      },
      reportValidity() {
        const valid = !required || !!valueProp;
        setErrorMessage(valid ? '' : customValidity || 'Please select a time.');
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
      setErrorMessage(valid ? '' : customValidity || 'Please select a time.');
      onBlur?.();
    }

    const hasError = !!(errorMessage || invalid);
    const selectClass = ['usa-select', hasError ? 'usa-input--error' : '']
      .filter(Boolean)
      .join(' ');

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
        <div className="usa-time-picker">
          <select
            id={inputId}
            className={selectClass}
            name={fieldName}
            disabled={disabled}
            required={required}
            aria-required={required ? 'true' : undefined}
            aria-invalid={hasError ? 'true' : 'false'}
            aria-describedby={ariaDescribedBy}
            value={valueProp}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">- Select -</option>
            {timeOptions.map((opt) => (
              <option key={opt.key} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </>
    );
  }
);
