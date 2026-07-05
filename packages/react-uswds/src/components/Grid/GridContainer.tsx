/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';

export type GridContainerVariant = 'default' | 'widescreen' | 'narrow';

export interface GridContainerProps {
  children?: ReactNode;
  /** Controls the max-width breakpoint modifier. Defaults to 'default' (1200px). */
  variant?: GridContainerVariant;
  className?: string;
}

/** Applies `grid-container` (and optional variant modifier) to a container div. */
export function GridContainer({
  children,
  variant = 'default',
  className,
}: GridContainerProps) {
  const classes = [
    'grid-container',
    variant === 'widescreen' ? 'grid-container--widescreen' : '',
    variant === 'narrow' ? 'grid-container--narrow' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
