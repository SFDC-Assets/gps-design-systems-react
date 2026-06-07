export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterGroup {
  id: string;
  label: string;
  type: 'checkbox' | 'radio';
  options: FilterOption[];
}

export type FiltersValue = Record<string, string | string[]>;

export interface FiltersPanelProps {
  groups: FilterGroup[];
  value: FiltersValue;
  onChange: (value: FiltersValue) => void;
  onClearAll: () => void;
  onApply?: () => void;
  resultCount?: number;
  className?: string;
}

export function FiltersPanel({
  groups,
  value,
  onChange,
  onClearAll,
  onApply,
  resultCount,
  className,
}: FiltersPanelProps) {
  const hasActive = Object.values(value).some((v) =>
    Array.isArray(v) ? v.length > 0 : Boolean(v)
  );

  function handleCheckbox(groupId: string, optValue: string, checked: boolean) {
    const current = (value[groupId] as string[]) ?? [];
    const next = checked
      ? [...current, optValue]
      : current.filter((v) => v !== optValue);
    onChange({ ...value, [groupId]: next });
  }

  function handleRadio(groupId: string, optValue: string) {
    onChange({ ...value, [groupId]: optValue });
  }

  function removeChip(groupId: string, optValue: string) {
    const current = value[groupId];
    if (Array.isArray(current)) {
      onChange({ ...value, [groupId]: current.filter((v) => v !== optValue) });
    } else {
      const { [groupId]: _removed, ...rest } = value;
      onChange(rest);
    }
  }

  // Collect active chips
  const chips: { groupId: string; value: string; label: string }[] = [];
  groups.forEach((group) => {
    const selected = value[group.id];
    if (!selected) return;
    if (Array.isArray(selected)) {
      selected.forEach((v) => {
        const opt = group.options.find((o) => o.value === v);
        if (opt) chips.push({ groupId: group.id, value: v, label: opt.label });
      });
    } else if (selected) {
      const opt = group.options.find((o) => o.value === selected);
      if (opt) chips.push({ groupId: group.id, value: selected as string, label: opt.label });
    }
  });

  return (
    <div className={['usa-filters-panel', className].filter(Boolean).join(' ')}>
      {chips.length > 0 && (
        <div className="usa-filters-panel__chips">
          {chips.map((chip) => (
            <button
              key={`${chip.groupId}-${chip.value}`}
              type="button"
              className="usa-chip"
              aria-label={`Remove filter: ${chip.label}`}
              onClick={() => removeChip(chip.groupId, chip.value)}
            >
              {chip.label} ×
            </button>
          ))}
          <button
            type="button"
            className="usa-button usa-button--unstyled"
            disabled={!hasActive}
            onClick={onClearAll}
          >
            Clear all
          </button>
        </div>
      )}

      {groups.map((group) => (
        <fieldset key={group.id} className="usa-fieldset usa-filters-panel__group">
          <legend className="usa-legend">{group.label}</legend>
          {group.options.map((opt) => {
            const inputId = `filter-${group.id}-${opt.value}`;
            if (group.type === 'radio') {
              return (
                <div key={opt.value} className="usa-radio">
                  <input
                    id={inputId}
                    className="usa-radio__input"
                    type="radio"
                    name={group.id}
                    value={opt.value}
                    checked={value[group.id] === opt.value}
                    onChange={() => handleRadio(group.id, opt.value)}
                  />
                  <label className="usa-radio__label" htmlFor={inputId}>
                    {opt.label}
                  </label>
                  {opt.count !== undefined && <span aria-hidden="true"> ({opt.count})</span>}
                </div>
              );
            }
            const checked = ((value[group.id] as string[]) ?? []).includes(opt.value);
            return (
              <div key={opt.value} className="usa-checkbox">
                <input
                  id={inputId}
                  className="usa-checkbox__input"
                  type="checkbox"
                  name={group.id}
                  value={opt.value}
                  checked={checked}
                  onChange={(e) => handleCheckbox(group.id, opt.value, e.target.checked)}
                />
                <label className="usa-checkbox__label" htmlFor={inputId}>
                  {opt.label}
                </label>
                {opt.count !== undefined && <span aria-hidden="true"> ({opt.count})</span>}
              </div>
            );
          })}
        </fieldset>
      ))}

      {onApply && (
        <button type="button" className="usa-button" onClick={onApply}>
          {resultCount !== undefined ? `Show ${resultCount} results` : 'Apply filters'}
        </button>
      )}
    </div>
  );
}
