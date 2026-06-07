export interface ToggleSwitchProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  hint?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function ToggleSwitch({
  id,
  label,
  checked,
  onChange,
  disabled,
  hint,
  size,
  className,
}: ToggleSwitchProps) {
  const wrapperClasses = [
    'usa-toggle',
    size === 'sm' ? 'usa-toggle--sm' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  function handleClick() {
    if (!disabled) onChange(!checked);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === ' ') {
      e.preventDefault();
      if (!disabled) onChange(!checked);
    }
  }

  return (
    <div className={wrapperClasses}>
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        aria-disabled={disabled ? 'true' : undefined}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        type="button"
        className="usa-toggle__track"
      />
      <label htmlFor={id} className="usa-toggle__label">
        {label}
      </label>
      {hint && <span className="usa-toggle__hint">{hint}</span>}
    </div>
  );
}
