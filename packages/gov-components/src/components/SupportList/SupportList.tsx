import type { ReactNode } from 'react';
import { useId } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface SupportListItem {
  icon?: ReactNode;
  title: string;
  description?: string;
  href: string;
  external?: boolean;
}

export interface SupportListProps {
  items: SupportListItem[];
  heading?: string;
  layout?: 'list' | 'grid';
  className?: string;
}

export function SupportList({
  items,
  heading = 'Get help',
  layout,
  className,
}: SupportListProps) {
  const headingId = useId();

  return (
    <section
      className={['usa-support-list', className].filter(Boolean).join(' ')}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="usa-support-list__heading">{heading}</h2>
      {items.length > 0 && (
        <ul
          className={[
            'usa-support-list__items',
            layout === 'grid' ? 'usa-card-group usa-support-list--grid' : null,
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {items.map((item, i) => (
            <li key={i} className="usa-support-list__item">
              {item.icon && (
                <span aria-hidden="true" className="usa-support-list__icon">
                  {item.icon}
                </span>
              )}
              <a
                href={sanitizeHref(item.href)}
                className="usa-support-list__title"
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
              >
                {item.title}
                {item.external && (
                  <span className="usa-sr-only"> (opens in new tab)</span>
                )}
              </a>
              {item.description && (
                <p className="usa-support-list__description">{item.description}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
