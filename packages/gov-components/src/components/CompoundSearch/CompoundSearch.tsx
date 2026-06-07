import { useId, useState } from 'react';

export interface SearchField {
  id: string;
  label: string;
  placeholder?: string;
  autoComplete?: string;
}

export interface CompoundSearchProps {
  primaryField: SearchField;
  secondaryField?: SearchField;
  submitLabel?: string;
  defaultPrimaryValue?: string;
  defaultSecondaryValue?: string;
  loading?: boolean;
  onSearch: (primary: string, secondary?: string) => void;
  className?: string;
}

export function CompoundSearch({
  primaryField,
  secondaryField,
  submitLabel = 'Search',
  defaultPrimaryValue = '',
  defaultSecondaryValue = '',
  loading,
  onSearch,
  className,
}: CompoundSearchProps) {
  const [primary, setPrimary] = useState(defaultPrimaryValue);
  const [secondary, setSecondary] = useState(defaultSecondaryValue);
  const formId = useId();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch(primary, secondary);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') handleSubmit(e as unknown as React.FormEvent);
  }

  return (
    <form
      id={formId}
      className={[
        'usa-search',
        secondaryField ? 'usa-search--compound' : null,
        'usa-compound-search',
        className,
      ].filter(Boolean).join(' ')}
      role="search"
      aria-label="Search"
      onSubmit={handleSubmit}
    >
      <div className="usa-compound-search__fields">
        <div className="usa-form-group">
          <label className="usa-label" htmlFor={primaryField.id}>
            {primaryField.label}
          </label>
          <input
            id={primaryField.id}
            className="usa-input"
            type="text"
            name="primary"
            placeholder={primaryField.placeholder}
            autoComplete={primaryField.autoComplete}
            value={primary}
            onChange={(e) => setPrimary(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        {secondaryField && (
          <div className="usa-form-group">
            <label className="usa-label" htmlFor={secondaryField.id}>
              {secondaryField.label}
            </label>
            <input
              id={secondaryField.id}
              className="usa-input"
              type="text"
              name="secondary"
              placeholder={secondaryField.placeholder}
              autoComplete={secondaryField.autoComplete}
              value={secondary}
              onChange={(e) => setSecondary(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
        )}
      </div>

      <button
        type="submit"
        className="usa-button"
        disabled={loading}
        aria-disabled={loading ? 'true' : undefined}
        aria-busy={loading}
      >
        {loading ? 'Searching…' : submitLabel}
      </button>
    </form>
  );
}
