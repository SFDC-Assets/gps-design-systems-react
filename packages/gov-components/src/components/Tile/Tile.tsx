import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface TileProps {
  title: string;
  href: string;
  description?: string;
  icon?: ReactNode;
  pictogram?: ReactNode;
  tag?: string;
  horizontal?: boolean;
  disabled?: boolean;
  external?: boolean;
  className?: string;
}

export function Tile({
  title,
  href,
  description,
  icon,
  pictogram,
  tag,
  horizontal,
  disabled,
  external,
  className,
}: TileProps) {
  const rootClasses = [
    'usa-tile',
    horizontal ? 'usa-tile--horizontal' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const iconNode = icon ?? pictogram;

  const body = (
    <>
      {iconNode && (
        <div className="usa-tile__icon" aria-hidden="true">
          {iconNode}
        </div>
      )}
      <div className="usa-tile__body">
        <h2 className="usa-tile__title">{title}</h2>
        {description && (
          <p className="usa-tile__description">{description}</p>
        )}
        {tag && <span className="usa-tag">{tag}</span>}
        {external && (
          <span className="usa-sr-only"> (opens in a new tab)</span>
        )}
      </div>
    </>
  );

  if (disabled) {
    return (
      <div className={rootClasses} aria-disabled="true">
        {body}
      </div>
    );
  }

  const linkProps = external
    ? { target: '_blank' as const, rel: 'noopener noreferrer' }
    : {};

  return (
    <div className={rootClasses}>
      <a className="usa-tile__link" href={sanitizeHref(href)} {...linkProps}>
        {body}
      </a>
    </div>
  );
}
