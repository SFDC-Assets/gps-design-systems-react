import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface SummaryListRow {
  key: string;
  value: ReactNode;
  changeHref?: string;
  changeLabel?: string;
}

export interface SummaryListProps {
  rows: SummaryListRow[];
  heading?: string;
  headingLevel?: 2 | 3 | 4;
  bordered?: boolean;
  className?: string;
}

export function SummaryList({
  rows,
  heading,
  headingLevel = 2,
  bordered,
  className,
}: SummaryListProps) {
  const HeadingTag = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

  return (
    <div className={['usa-summary-list-wrapper', className].filter(Boolean).join(' ')}>
      {heading && <HeadingTag>{heading}</HeadingTag>}
      <dl className="usa-summary-list">
        {rows.map((row, i) => (
          <div
            key={i}
            className={[
              'usa-summary-list__row',
              bordered ? 'usa-summary-list__row--bordered' : null,
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <dt className="usa-summary-list__key">{row.key}</dt>
            <dd className="usa-summary-list__value">
              {row.value !== undefined && row.value !== '' && row.value !== null
                ? row.value
                : '—'}
            </dd>
            {row.changeHref && (
              <dd className="usa-summary-list__actions">
                <a
                  href={sanitizeHref(row.changeHref)}
                  aria-label={`${row.changeLabel ?? 'Change'} ${row.key}`}
                >
                  {row.changeLabel ?? 'Change'}
                </a>
              </dd>
            )}
          </div>
        ))}
      </dl>
    </div>
  );
}
