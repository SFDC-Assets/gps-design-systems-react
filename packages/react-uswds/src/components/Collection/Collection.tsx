/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import type { HeadingLevel } from '../Alert/Alert';
import { sanitizeHref } from '../../utils/sanitizeHref';
import { useI18n } from '../../hooks/useI18n';

export interface CollectionTag {
  label: string;
  isNew?: boolean;
}

export interface CollectionItem {
  title: string;
  href?: string;
  description?: string;
  author?: string;
  date?: string;
  dateStr?: string;
  imgSrc?: string;
  imgAlt?: string;
  tags?: CollectionTag[];
}

export interface CollectionProps {
  items?: CollectionItem[];
  headingLevel?: HeadingLevel;
}

const VALID_HEADINGS = new Set<HeadingLevel>(['h2', 'h3', 'h4', 'h5', 'h6']);

export function Collection({
  items = [],
  headingLevel = 'h3',
}: CollectionProps) {
  const { t } = useI18n();
  const resolvedLevel: HeadingLevel = VALID_HEADINGS.has(headingLevel)
    ? headingLevel
    : 'h3';
  const HeadingTag = resolvedLevel;

  return (
    <ul className="usa-collection">
      {items.map((item) => {
        const hasMeta = Boolean(item.author || item.dateStr);
        const tags = Array.isArray(item.tags) ? item.tags : [];
        const hasTags = tags.length > 0;

        return (
          <li key={item.title} className="usa-collection__item">
            {item.imgSrc && (
              <img
                className="usa-collection__img"
                src={item.imgSrc}
                alt={item.imgAlt ?? ''}
              />
            )}
            <div className="usa-collection__body">
              <HeadingTag className="usa-collection__heading">
                <a className="usa-link" href={sanitizeHref(item.href ?? '#')}>
                  {item.title}
                </a>
              </HeadingTag>
              {item.description && (
                <p className="usa-collection__description">
                  {item.description}
                </p>
              )}
              {hasMeta && (
                <ul
                  className="usa-collection__meta"
                  aria-label={t('collection.moreInfo')}
                >
                  {item.author && (
                    <li className="usa-collection__meta-item">{item.author}</li>
                  )}
                  {item.dateStr && (
                    <li className="usa-collection__meta-item">
                      <time dateTime={item.date}>{item.dateStr}</time>
                    </li>
                  )}
                </ul>
              )}
              {hasTags && (
                <ul className="usa-collection__meta" aria-label={t('collection.topics')}>
                  {tags.map((tag) => (
                    <li
                      key={tag.label}
                      className={`usa-collection__meta-item usa-tag${tag.isNew ? ' usa-tag--new' : ''}`}
                    >
                      {tag.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
