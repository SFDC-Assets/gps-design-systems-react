/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';

export type ColValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 'fill' | 'auto';

export interface GridProps {
  children?: ReactNode;
  /** Number of columns at mobile (base) breakpoint. */
  col?: ColValue;
  /** Number of columns at tablet breakpoint (640px+). */
  tablet?: ColValue;
  /** Number of columns at desktop breakpoint (1024px+). */
  desktop?: ColValue;
  /** Stacks children as rows instead of columns. */
  row?: boolean;
  /** Applies `grid-gap` or `grid-gap-{size}`. */
  gap?: boolean | 'sm' | 'md' | 'lg' | '2px' | '05' | '1' | '2' | '3' | '4' | '5' | '6';
  className?: string;
}

function colClass(prefix: string, val?: ColValue): string {
  if (val === undefined) return '';
  if (val === 'fill') return `${prefix}grid-col-fill`;
  if (val === 'auto') return `${prefix}grid-col-auto`;
  return `${prefix}grid-col-${val}`;
}

/**
 * Grid column — applies USWDS `grid-col-*`, `tablet:grid-col-*`, `desktop:grid-col-*`
 * utility classes. Nest inside `<GridContainer>` or any `usa-grid-row` element.
 */
export function Grid({
  children,
  col,
  tablet,
  desktop,
  row = false,
  gap,
  className,
}: GridProps) {
  const gapClass =
    gap === true
      ? 'grid-gap'
      : gap
      ? `grid-gap-${gap}`
      : '';

  const classes = [
    row ? 'grid-row' : '',
    colClass('', col),
    colClass('tablet:', tablet),
    colClass('desktop:', desktop),
    gapClass,
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
