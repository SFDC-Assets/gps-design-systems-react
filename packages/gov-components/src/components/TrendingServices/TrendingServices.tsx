import { sanitizeHref } from '../../utils/sanitizeHref';

export interface TrendingServiceItem {
  label: string;
  href: string;
  description?: string;
}

export interface TrendingServicesProps {
  items: TrendingServiceItem[];
  heading?: string;
  maxItems?: number;
  showRanks?: boolean;
  loading?: boolean;
  className?: string;
}

export function TrendingServices({
  items,
  heading,
  maxItems,
  showRanks,
  loading,
  className,
}: TrendingServicesProps) {
  const visible = maxItems && maxItems > 0 ? items.slice(0, maxItems) : items;
  const skeletonCount = maxItems ?? 5;

  const rootClasses = ['usa-trending-services', className].filter(Boolean).join(' ');

  return (
    <div className={rootClasses}>
      {heading && (
        <h2 className="usa-trending-services__heading">{heading}</h2>
      )}
      {loading ? (
        <ol className="usa-trending-services__list" aria-busy="true">
          {Array.from({ length: skeletonCount }, (_, i) => (
            <li key={i} className="usa-trending-services__item">
              <span
                className="usa-trending-services__skeleton"
                aria-hidden="true"
              />
            </li>
          ))}
        </ol>
      ) : visible.length > 0 ? (
        <ol className="usa-trending-services__list">
          {visible.map((item, i) => (
            <li key={i} className="usa-trending-services__item">
              {showRanks && (
                <span
                  className="usa-trending-services__rank"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
              )}
              <a href={sanitizeHref(item.href)} className="usa-trending-services__link">
                {showRanks && (
                  <span className="usa-sr-only">Rank {i + 1}: </span>
                )}
                {item.label}
              </a>
              {item.description && (
                <p className="usa-trending-services__description">
                  {item.description}
                </p>
              )}
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
