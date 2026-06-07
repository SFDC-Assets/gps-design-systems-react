import { useId, useState } from 'react';

export interface StatementOfTruthProps {
  statementText: string;
  checkboxLabel: string;
  nameLabel?: string;
  nameToMatch?: string;
  nameError?: string;
  onValidChange?: (valid: boolean) => void;
  className?: string;
}

export function StatementOfTruth({
  statementText,
  checkboxLabel,
  nameLabel = 'Your full name',
  nameToMatch,
  nameError,
  onValidChange,
  className,
}: StatementOfTruthProps) {
  const nameId = useId();
  const checkboxId = useId();
  const [name, setName] = useState('');
  const [checked, setChecked] = useState(false);

  function validate(currentName: string, currentChecked: boolean) {
    if (!currentChecked) { onValidChange?.(false); return; }
    if (nameToMatch) {
      onValidChange?.(currentName.trim().toLowerCase() === nameToMatch.trim().toLowerCase());
    } else {
      onValidChange?.(true);
    }
  }

  return (
    <fieldset className={['usa-fieldset', className].filter(Boolean).join(' ')}>
      <legend className="usa-legend">{statementText}</legend>
      <div className="usa-form-group">
        <label className="usa-label" htmlFor={nameId}>{nameLabel}</label>
        {nameError && <span className="usa-error-message" role="alert">{nameError}</span>}
        <input
          id={nameId}
          className="usa-input"
          type="text"
          autoComplete="off"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="usa-checkbox">
        <input
          id={checkboxId}
          className="usa-checkbox__input"
          type="checkbox"
          checked={checked}
          onChange={(e) => {
            const next = e.target.checked;
            setChecked(next);
            validate(name, next);
          }}
        />
        <label className="usa-checkbox__label" htmlFor={checkboxId}>
          {checkboxLabel}
        </label>
      </div>
    </fieldset>
  );
}
