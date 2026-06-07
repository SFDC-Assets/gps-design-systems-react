export interface DotBadgeProps {
  label: string;
  color?: 'default' | 'warning' | 'error';
  visible?: boolean;
  className?: string;
}

export function DotBadge({ label, color, visible = true, className }: DotBadgeProps) {
  if (!visible) return null;

  const classes = [
    'usa-dot-badge',
    color === 'error' ? 'usa-dot-badge--error' : null,
    color === 'warning' ? 'usa-dot-badge--warning' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={classes}>
      <span aria-hidden="true" className="usa-dot-badge__dot" />
      <span className="usa-sr-only">{label}</span>
    </span>
  );
}

export interface NumberBadgeProps {
  count: number;
  label: string;
  max?: number;
  className?: string;
}

export function NumberBadge({ count, label, max = 99, className }: NumberBadgeProps) {
  if (count === 0) return null;

  const display = count > max ? `${max}+` : String(count);

  const classes = ['usa-number-badge', className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      <span aria-hidden="true">{display}</span>
      <span className="usa-sr-only">{label}</span>
    </span>
  );
}
