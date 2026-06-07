export interface EligibilityCategory {
  id: string;
  label: string;
  description?: string;
  resultCount?: number;
  exclusive?: boolean;
}

export interface EligibilityFilterProps {
  categories: EligibilityCategory[];
  selectedIds: string[];
  onChange: (ids: string[]) => void;
  multiSelect?: boolean;
  heading?: string;
  showResultCounts?: boolean;
  className?: string;
}

export function EligibilityFilter({
  categories,
  selectedIds,
  onChange,
  multiSelect = false,
  heading,
  showResultCounts,
  className,
}: EligibilityFilterProps) {
  const rootClasses = ['usa-eligibility-filter', className].filter(Boolean).join(' ');
  const inputType = multiSelect ? 'checkbox' : 'radio';

  function handleChange(category: EligibilityCategory) {
    if (!multiSelect) {
      onChange([category.id]);
      return;
    }
    if (category.exclusive) {
      onChange([category.id]);
      return;
    }
    const alreadySelected = selectedIds.includes(category.id);
    const withoutExclusive = selectedIds.filter((id) => {
      const cat = categories.find((c) => c.id === id);
      return !cat?.exclusive;
    });
    if (alreadySelected) {
      onChange(withoutExclusive.filter((id) => id !== category.id));
    } else {
      onChange([...withoutExclusive, category.id]);
    }
  }

  return (
    <div className={rootClasses}>
      <fieldset className="usa-fieldset">
        {heading && <legend className="usa-legend">{heading}</legend>}
        <div className="usa-form-group">
          {categories.map((cat) => {
            const inputId = `eligibility-${cat.id}`;
            const descId = cat.description ? `eligibility-desc-${cat.id}` : undefined;

            return (
              <div key={cat.id} className={`usa-${inputType}`}>
                <input
                  className={`usa-${inputType}__input`}
                  type={inputType}
                  id={inputId}
                  name={multiSelect ? `eligibility-${cat.id}` : 'eligibility'}
                  value={cat.id}
                  checked={selectedIds.includes(cat.id)}
                  onChange={() => handleChange(cat)}
                  aria-describedby={descId}
                />
                <label className={`usa-${inputType}__label`} htmlFor={inputId}>
                  {cat.label}
                  {showResultCounts && cat.resultCount !== undefined && (
                    <span>
                      {' '}
                      <span aria-hidden="true">{cat.resultCount}</span>
                      <span className="usa-sr-only">{cat.resultCount} results</span>
                    </span>
                  )}
                </label>
                {cat.description && (
                  <p id={descId} className="usa-hint">
                    {cat.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
