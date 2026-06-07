import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface QuoteProps {
  children: ReactNode;
  attribution?: string;
  source?: string;
  sourceHref?: string;
  lang?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Quote({
  children,
  attribution,
  source,
  sourceHref,
  lang,
  size,
  className,
}: QuoteProps) {
  const rootClasses = [
    'usa-quote',
    size === 'lg' ? 'usa-quote--lg' : null,
    size === 'sm' ? 'usa-quote--sm' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const hasCaption = attribution || source;

  const sourceNode = source
    ? sourceHref
      ? <a href={sanitizeHref(sourceHref)} className="usa-quote__source">{source}</a>
      : <span className="usa-quote__source">{source}</span>
    : null;

  return (
    <figure className={rootClasses}>
      <blockquote className="usa-quote__text" lang={lang || undefined}>
        {children}
      </blockquote>
      {hasCaption && (
        <figcaption>
          {attribution && (
            <span className="usa-quote__attribution">{attribution}</span>
          )}
          {sourceNode}
        </figcaption>
      )}
    </figure>
  );
}
