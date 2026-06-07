export interface StatTileProps {
  value: string;
  label: string;
  context?: string;
  trend?: 'up' | 'down';
  trendPositive?: boolean;
  trendValue?: string;
  trendLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const UP_ARROW = '▲';
const DOWN_ARROW = '▼';

export function StatTile({
  value,
  label,
  context,
  trend,
  trendPositive,
  trendValue,
  trendLabel,
  size,
  className,
}: StatTileProps) {
  const rootClasses = [
    'usa-stat-tile',
    size === 'lg' ? 'usa-stat-tile--lg' : null,
    size === 'sm' ? 'usa-stat-tile--sm' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const trendClasses = [
    'usa-stat-tile__trend',
    trend === 'up' ? 'usa-stat-tile__trend--up' : null,
    trend === 'down' ? 'usa-stat-tile__trend--down' : null,
    trendPositive ? 'usa-stat-tile__trend--positive' : 'usa-stat-tile__trend--negative',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClasses}>
      <p className="usa-stat-tile__value">{value}</p>
      <p className="usa-stat-tile__label">{label}</p>
      {context && <p className="usa-stat-tile__context">{context}</p>}
      {trend && (
        <p className={trendClasses}>
          <span aria-hidden="true">
            {trend === 'up' ? UP_ARROW : DOWN_ARROW}
          </span>
          {trendValue && <span>{trendValue}</span>}
          {trendLabel && <span className="usa-sr-only">{trendLabel}</span>}
        </p>
      )}
    </div>
  );
}
