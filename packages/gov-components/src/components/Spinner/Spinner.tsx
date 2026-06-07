export interface SpinnerProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  center?: boolean;
  overlay?: boolean;
  className?: string;
}

export function Spinner({
  label = 'Loading...',
  size,
  center = false,
  overlay = false,
  className,
}: SpinnerProps) {
  const classes = [
    'usa-spinner',
    size === 'sm' ? 'usa-spinner--sm' : null,
    size === 'lg' ? 'usa-spinner--lg' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const spinner = (
    <span
      role="status"
      aria-label={label}
      className={classes}
    />
  );

  if (overlay) {
    return (
      <div className="usa-spinner-overlay" data-testid="spinner-overlay">
        {spinner}
      </div>
    );
  }

  if (center) {
    return (
      <div className="usa-spinner__center">
        {spinner}
      </div>
    );
  }

  return spinner;
}
