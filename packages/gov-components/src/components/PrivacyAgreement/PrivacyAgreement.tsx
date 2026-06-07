import { sanitizeHref } from '../../utils/sanitizeHref';

export interface PrivacyAgreementProps {
  privacyPolicyHref: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
  statement?: string;
  error?: string;
  className?: string;
}

export function PrivacyAgreement({
  privacyPolicyHref,
  checked,
  onChange,
  id = 'privacy-agreement',
  statement,
  error,
  className,
}: PrivacyAgreementProps) {
  const errorId = `${id}-error`;

  const defaultStatement = (
    <>
      I have read and agree to the{' '}
      <a
        href={sanitizeHref(privacyPolicyHref)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Privacy policy (opens in new tab)"
      >
        privacy policy
      </a>
      .
    </>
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
      {error && (
        <span id={errorId} className="usa-error-message" role="alert">
          {error}
        </span>
      )}
      <div className="usa-checkbox">
        <input
          id={id}
          className="usa-checkbox__input"
          type="checkbox"
          checked={checked}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => onChange(e.target.checked)}
        />
        <label className="usa-checkbox__label" htmlFor={id}>
          {statement ?? defaultStatement}
        </label>
      </div>
    </div>
  );
}
