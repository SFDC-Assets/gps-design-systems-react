import type { ReactNode } from 'react';
import { Figure } from '../Figure/Figure';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface ArticleTag {
  label: string;
  href?: string;
}

export interface ArticleHeroImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ArticleLayoutProps {
  heading: string;
  headingLevel?: 1 | 2 | 3;
  publishedDate?: string;
  updatedDate?: string;
  leadText?: string;
  heroImage?: ArticleHeroImage;
  tags?: ArticleTag[];
  children: ReactNode;
  className?: string;
}

function parseIsoDate(value: string | undefined): string | null {
  if (!value) return null;
  const d = new Date(value);
  if (isNaN(d.getTime())) return null;
  // Return the ISO date-only portion from the original value if it looks like YYYY-MM-DD
  return /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : d.toISOString().slice(0, 10);
}

export function ArticleLayout({
  heading,
  headingLevel = 1,
  publishedDate,
  updatedDate,
  leadText,
  heroImage,
  tags,
  children,
  className,
}: ArticleLayoutProps) {
  const HeadingTag = `h${headingLevel}` as 'h1' | 'h2' | 'h3';
  const pubIso = parseIsoDate(publishedDate);
  const updIso = parseIsoDate(updatedDate);
  const hasMeta = pubIso || updIso;
  const hasTags = tags && tags.length > 0;

  return (
    <article className={['usa-article', className].filter(Boolean).join(' ')}>
      {heroImage && (
        <Figure src={heroImage.src} alt={heroImage.alt} caption={heroImage.caption} />
      )}

      <HeadingTag className="usa-article__heading">{heading}</HeadingTag>

      {hasMeta && (
        <div className="usa-article__meta">
          {pubIso && (
            <time dateTime={pubIso}>{pubIso}</time>
          )}
          {updIso && (
            <time dateTime={updIso}>Updated: {updIso}</time>
          )}
        </div>
      )}

      {leadText && <p className="usa-intro">{leadText}</p>}

      <div className="usa-prose">{children}</div>

      {hasTags && (
        <ul className="usa-tag-group">
          {tags!.map((tag, i) => (
            <li key={i} className="usa-tag-group__item">
              {tag.href ? (
                <a href={sanitizeHref(tag.href)} className="usa-tag">
                  {tag.label}
                </a>
              ) : (
                <span className="usa-tag">{tag.label}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
