import { useId } from 'react';

export interface NumberInputProps {
  id: string;
  label: string;
  name: string;
  value: number | string;
  onChange: (value: number | string) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  showStepper?: boolean;
  error?: string;
  hint?: string;
  className?: string;
}

export function NumberInput({
  id,
  label,
  name,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  showStepper,
  error,
  hint,
  className,
}: NumberInputProps) {
  const hintId = useId();
  const errorId = useId();

  const numValue = typeof value === 'string' ? parseFloat(value) : value;

  function handleChange(raw: string) {
    if (raw === '') { onChange(''); return; }
    const filtered = raw.replace(/[^\d]/g, '');
    onChange(filtered === '' ? '' : Number(filtered));
  }

  const describedBy = [hint ? hintId : null, error ? errorId : null]
    .filter(Boolean)
    .join(' ') || undefined;

  const hasWrapper = prefix || suffix || showStepper;

  const inputEl = (
    <input
      id={id}
      name={name}
      className={['usa-input', error ? 'usa-input--error' : null].filter(Boolean).join(' ')}
      type="text"
      inputMode="numeric"
      role="spinbutton"
      value={value}
      onChange={(e) => handleChange(e.target.value)}
      aria-describedby={describedBy}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={isNaN(numValue) ? undefined : numValue}
    />
  );

  return (
    <div
      className={[
        'usa-form-group',
        error ? 'usa-form-group--error' : null,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <label className="usa-label" htmlFor={id}>{label}</label>
      {hint && <span id={hintId} className="usa-hint">{hint}</span>}
      {error && <span id={errorId} className="usa-error-message" role="alert">{error}</span>}
      {hasWrapper ? (
        <div className="usa-input-group">
          {prefix && (
            <div className="usa-input-prefix" aria-hidden="true">{prefix}</div>
          )}
          {inputEl}
          {suffix && (
            <div className="usa-input-suffix" aria-hidden="true">{suffix}</div>
          )}
          {showStepper && (
            <>
              <button
                type="button"
                className="usa-stepper-button usa-stepper-button--decrease"
                aria-label={`Decrease ${label}`}
                disabled={min !== undefined && numValue <= min}
                onClick={() => onChange(numValue - step)}
              >
                −
              </button>
              <button
                type="button"
                className="usa-stepper-button usa-stepper-button--increase"
                aria-label={`Increase ${label}`}
                disabled={max !== undefined && numValue >= max}
                onClick={() => onChange(numValue + step)}
              >
                +
              </button>
            </>
          )}
        </div>
      ) : inputEl}
    </div>
  );
}
