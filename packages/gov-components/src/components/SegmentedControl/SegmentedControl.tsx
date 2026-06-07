export interface SegmentedOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SegmentedControlProps {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  name: string;
  label: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
  className?: string;
}

export function SegmentedControl({
  options,
  value,
  onChange,
  name: _name,
  label,
  size,
  disabled,
  className,
}: SegmentedControlProps) {
  const classes = [
    'usa-segmented-control',
    size === 'sm' ? 'usa-segmented-control--sm' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  function handleKeyDown(e: React.KeyboardEvent, idx: number) {
    if (disabled) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % options.length;
      onChange(options[next].value);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + options.length) % options.length;
      onChange(options[prev].value);
    }
  }

  return (
    <div className={classes} role="radiogroup" aria-label={label}>
      {options.map((opt, i) => {
        const isSelected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            className={[
              'usa-segmented-control__option',
              isSelected ? 'usa-segmented-control__option--selected' : null,
            ]
              .filter(Boolean)
              .join(' ')}
            aria-checked={isSelected}
            tabIndex={isSelected ? 0 : -1}
            disabled={disabled || opt.disabled}
            onClick={() => !disabled && onChange(opt.value)}
            onKeyDown={(e) => handleKeyDown(e, i)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
