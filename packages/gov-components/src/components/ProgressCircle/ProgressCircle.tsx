export interface ProgressCircleProps {
  value?: number;
  max?: number;
  label: string;
  size?: 'sm' | 'md' | 'lg';
  color?: 'default' | 'success' | 'warning' | 'error';
  showValue?: boolean;
  valueFormat?: (value: number, max: number) => string;
  className?: string;
}

const CIRCUMFERENCE = 2 * Math.PI * 40; // r=40

export function ProgressCircle({
  value,
  max = 100,
  label,
  size,
  color,
  showValue = true,
  valueFormat,
  className,
}: ProgressCircleProps) {
  const isIndeterminate = value === undefined;
  const clamped = isIndeterminate ? 0 : Math.max(0, Math.min(value, max));
  const percent = isIndeterminate ? 0 : Math.round((clamped / max) * 100);
  const displayText = valueFormat ? valueFormat(clamped, max) : `${percent}%`;
  const offset = CIRCUMFERENCE - (clamped / max) * CIRCUMFERENCE;

  const classes = [
    'usa-progress-circle',
    size === 'sm' ? 'usa-progress-circle--sm' : null,
    size === 'lg' ? 'usa-progress-circle--lg' : null,
    color && color !== 'default' ? `usa-progress-circle--${color}` : null,
    isIndeterminate ? 'usa-progress-circle--indeterminate spinning' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      role="progressbar"
      aria-label={label}
      {...(!isIndeterminate ? {
        'aria-valuenow': clamped,
        'aria-valuemin': 0,
        'aria-valuemax': max,
      } : {})}
    >
      <svg className="usa-progress-circle__svg" viewBox="0 0 100 100" aria-hidden="true">
        <circle
          className="usa-progress-circle__track"
          cx="50" cy="50" r="40"
          fill="none"
          strokeWidth="8"
        />
        <circle
          className="usa-progress-circle__fill"
          cx="50" cy="50" r="40"
          fill="none"
          strokeWidth="8"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          transform="rotate(-90 50 50)"
        />
      </svg>
      {showValue && !isIndeterminate && (
        <span className="usa-progress-circle__value" aria-hidden="true">
          {displayText}
        </span>
      )}
    </div>
  );
}
