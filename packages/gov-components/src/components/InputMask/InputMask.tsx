import { useId, useState } from 'react';

export type MaskType = 'phone' | 'zip' | 'ssn' | 'ein' | 'date';

const MASK_HINTS: Record<MaskType, string> = {
  phone: '(XXX) XXX-XXXX',
  zip: 'XXXXX',
  ssn: 'XXX-XX-XXXX',
  ein: 'XX-XXXXXXX',
  date: 'MM/DD/YYYY',
};

const MASK_AUTOCOMPLETE: Record<MaskType, string> = {
  phone: 'tel',
  zip: 'postal-code',
  ssn: 'off',
  ein: 'off',
  date: 'off',
};

function applyMask(raw: string, mask: MaskType): string {
  const digits = raw.replace(/\D/g, '');
  switch (mask) {
    case 'phone': {
      if (digits.length <= 3) return digits.length ? `(${digits}` : '';
      if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
    }
    case 'zip':
      return digits.slice(0, 5);
    case 'ssn': {
      if (digits.length <= 3) return digits;
      if (digits.length <= 5) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
      return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5, 9)}`;
    }
    case 'ein': {
      if (digits.length <= 2) return digits;
      return `${digits.slice(0, 2)}-${digits.slice(2, 9)}`;
    }
    default:
      return raw;
  }
}

export interface InputMaskProps {
  id: string;
  label: string;
  name: string;
  mask: MaskType;
  value?: string;
  onChange?: (raw: string, formatted: string) => void;
  hint?: string;
  error?: string;
  className?: string;
}

export function InputMask({
  id,
  label,
  name,
  mask,
  value: externalValue,
  onChange,
  hint,
  error,
  className,
}: InputMaskProps) {
  const [internalValue, setInternalValue] = useState('');
  const hintId = useId();
  const errorId = useId();

  const displayValue = externalValue !== undefined ? externalValue : internalValue;

  const describedBy = [
    (hint || !hint) ? hintId : null, // hint always linked (may be auto-hint)
    error ? errorId : null,
  ]
    .filter(Boolean)
    .join(' ');

  function handleChange(raw: string) {
    const digits = raw.replace(/\D/g, '');
    const formatted = applyMask(digits, mask);
    setInternalValue(formatted);
    onChange?.(digits, formatted);
  }

  const autoHint = MASK_HINTS[mask];
  const displayHint = hint ?? autoHint;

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
      {displayHint && (
        <span id={hintId} className="usa-hint">{displayHint}</span>
      )}
      {error && (
        <span id={errorId} className="usa-error-message" role="alert">{error}</span>
      )}
      <input
        id={id}
        name={name}
        className="usa-input usa-input--masked"
        type="text"
        inputMode="numeric"
        autoComplete={MASK_AUTOCOMPLETE[mask]}
        value={displayValue}
        aria-describedby={describedBy}
        onChange={(e) => handleChange(e.target.value)}
      />
    </div>
  );
}
