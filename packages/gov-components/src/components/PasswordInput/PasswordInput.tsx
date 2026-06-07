import { useId, useState } from 'react';
import { useI18n } from '../../hooks/useI18n';

export interface PasswordInputProps {
  id: string;
  label: string;
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  hint?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  className?: string;
}

export function PasswordInput({
  id,
  label,
  name,
  value,
  onChange,
  hint,
  error,
  required,
  disabled,
  autoComplete = 'current-password',
  className,
}: PasswordInputProps) {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  const hintId = useId();
  const errorId = useId();
  const announcerId = useId();

  const describedBy = [
    hint ? hintId : null,
    error ? errorId : null,
  ]
    .filter(Boolean)
    .join(' ') || undefined;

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
      <label className="usa-label" htmlFor={id}>
        {label}
      </label>
      {hint && (
        <span id={hintId} className="usa-hint">
          {hint}
        </span>
      )}
      {error && (
        <span id={errorId} className="usa-error-message" role="alert">
          {error}
        </span>
      )}
      <div className="usa-input-group">
        <input
          id={id}
          className={['usa-input', error ? 'usa-input--error' : null].filter(Boolean).join(' ')}
          type={show ? 'text' : 'password'}
          name={name}
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          aria-describedby={describedBy}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
        />
        <button
          type="button"
          className="usa-show-password"
          aria-label={show ? t('passwordInput.hideAriaLabel') : t('passwordInput.showAriaLabel')}
          aria-controls={id}
          disabled={disabled}
          onClick={(e) => {
            // Prevent focus from moving to button; keep focus on input
            e.preventDefault();
            setShow((s) => !s);
            document.getElementById(id)?.focus();
          }}
        >
          {show ? t('passwordInput.hide') : t('passwordInput.show')}
        </button>
      </div>
      <span id={announcerId} className="usa-sr-only" aria-live="polite">
        {show ? t('passwordInput.visible') : ''}
      </span>
    </div>
  );
}
