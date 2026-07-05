/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';
import React from 'react';
import { safeHtml } from '../../utils/safeHtml';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type CardVariant =
  | ''
  | 'header-first'
  | 'flag'
  | 'flag-right'
  | 'exdent';
export type CardHeadingLevel = 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface CardProps extends React.HTMLAttributes<HTMLLIElement> {
  heading?: string;
  /**
   * Markdown-rendered HTML for the card body. Sanitized via DOMPurify before
   * rendering. Use only admin-authored content — never raw user input.
   */
  body?: string;
  href?: string;
  mediaUrl?: string;
  mediaAlt?: string;
  headingLevel?: CardHeadingLevel;
  variant?: CardVariant;
  mediaInset?: boolean;
  children?: ReactNode;
  /** Rendered into the card footer area. */
  footer?: ReactNode;
}

const VALID_VARIANTS = new Set<CardVariant>([
  '',
  'header-first',
  'flag',
  'flag-right',
  'exdent',
]);
const VALID_HEADING_LEVELS = new Set<CardHeadingLevel>([
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
]);

export function Card({
  heading = '',
  body = '',
  href = '',
  mediaUrl = '',
  mediaAlt = '',
  headingLevel = 'h2',
  variant = '',
  mediaInset = false,
  children,
  footer,
  className: classNameProp,
  ...rest
}: CardProps) {
  const resolvedVariant: CardVariant = VALID_VARIANTS.has(variant)
    ? variant
    : '';
  const resolvedLevel: CardHeadingLevel = VALID_HEADING_LEVELS.has(headingLevel)
    ? headingLevel
    : 'h2';

  const className = [
    'usa-card',
    resolvedVariant === 'header-first' ? 'usa-card--header-first' : '',
    resolvedVariant === 'flag' || resolvedVariant === 'flag-right'
      ? 'usa-card--flag'
      : '',
    resolvedVariant === 'flag-right' ? 'usa-card--media-right' : '',
    resolvedVariant === 'exdent' ? 'usa-card--exdent' : '',
    classNameProp,
  ]
    .filter(Boolean)
    .join(' ');

  const mediaClass = [
    'usa-card__media',
    mediaInset ? 'usa-card__media--inset' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const HeadingTag = resolvedLevel;

  return (
    <li className={className} {...rest}>
      <div className="usa-card__container">
        <div className="usa-card__header">
          <HeadingTag className="usa-card__heading">
            {href ? <a href={sanitizeHref(href)}>{heading}</a> : heading}
          </HeadingTag>
        </div>
        {mediaUrl && (
          <div className={mediaClass}>
            <div className="usa-card__img">
              <img src={mediaUrl} alt={mediaAlt} />
            </div>
          </div>
        )}
        <div className="usa-card__body">
          {body && (
            <div
              className="usa-card__body-text"
              // safeHtml() runs DOMPurify before handing to React
              dangerouslySetInnerHTML={safeHtml(body)}
            />
          )}
          {children}
        </div>
        {footer && <div className="usa-card__footer">{footer}</div>}
      </div>
    </li>
  );
}
