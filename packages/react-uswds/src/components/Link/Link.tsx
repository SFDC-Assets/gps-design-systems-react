/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface LinkProps {
  /** Link destination. Passed through sanitizeHref() — unsafe schemes return '#'. */
  href: string;
  children?: ReactNode;
  /** Override link text when no children are provided. */
  label?: string;
  /**
   * When true, sets target="_blank" and rel="noreferrer noopener" and appends
   * a visually-hidden "opens in a new tab" announcement for screen readers.
   */
  external?: boolean;
  /** Applies `usa-link--external` visual indicator (exit icon). */
  externalIndicator?: boolean;
  variant?: 'default' | 'nav' | 'breadcrumb';
  className?: string;
}

/** Accessible anchor with USWDS `usa-link` styling and built-in href sanitization. */
export function Link({
  href,
  children,
  label,
  external = false,
  externalIndicator = false,
  variant = 'default',
  className,
}: LinkProps) {
  const classes = [
    'usa-link',
    variant === 'nav' ? 'usa-nav__link' : '',
    variant === 'breadcrumb' ? 'usa-breadcrumb__link' : '',
    externalIndicator || external ? 'usa-link--external' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const content = children ?? label;

  return (
    <a
      className={classes}
      href={sanitizeHref(href)}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
    >
      {content}
      {external && (
        <span className="usa-sr-only"> opens in a new tab</span>
      )}
    </a>
  );
}
