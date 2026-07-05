/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import React from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  ariaLabel?: string;
  wrap?: boolean;
  /** JSON string or pre-parsed array of BreadcrumbItem. */
  items?: string | BreadcrumbItem[];
}

function parseItems(raw: string | BreadcrumbItem[]): BreadcrumbItem[] {
  if (Array.isArray(raw)) return raw;
  try {
    const parsed: unknown = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? (parsed as BreadcrumbItem[]) : [];
  } catch {
    return [];
  }
}

export function Breadcrumb({
  ariaLabel = 'Breadcrumb',
  wrap = false,
  items = '[]',
  className: classNameProp,
  ...rest
}: BreadcrumbProps) {
  const parsedItems = parseItems(items);

  // Last item is always current regardless of the `current` flag.
  const computedItems = parsedItems.map((item, index) => ({
    ...item,
    isCurrent: Boolean(item.current || index === parsedItems.length - 1),
  }));

  const className = ['usa-breadcrumb', wrap ? 'usa-breadcrumb--wrap' : '', classNameProp]
    .filter(Boolean)
    .join(' ');

  return (
    <nav className={className} aria-label={ariaLabel} {...rest}>
      <ol className="usa-breadcrumb__list">
        {computedItems.map((item) => (
          <li
            key={item.href ?? item.label}
            className={['usa-breadcrumb__list-item', item.isCurrent ? 'usa-current' : ''].filter(Boolean).join(' ')}
            aria-current={item.isCurrent ? 'page' : undefined}
          >
            {item.isCurrent ? (
              <span>{item.label}</span>
            ) : (
              <a href={sanitizeHref(item.href)} className="usa-breadcrumb__link">
                <span>{item.label}</span>
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
