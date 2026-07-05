/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';

export interface LabelProps {
  /** The `for` / `htmlFor` attribute linking to the input's id. */
  htmlFor: string;
  children?: ReactNode;
  /** When true, appends a `<abbr title="required">*</abbr>` required marker. */
  required?: boolean;
  /** When true, renders with `usa-label--error` modifier. */
  error?: boolean;
  className?: string;
}

/**
 * Standalone `usa-label` element.
 *
 * Individual field components (Input, Select, etc.) render their own labels
 * internally. This export is for consumers assembling custom layouts that need
 * a label outside of the built-in field wrapper.
 */
export function Label({
  htmlFor,
  children,
  required = false,
  error = false,
  className,
}: LabelProps) {
  const classes = [
    'usa-label',
    error ? 'usa-label--error' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <label className={classes} htmlFor={htmlFor}>
      {children}
      {required && (
        <abbr title="required" className="usa-hint usa-hint--required">
          *
        </abbr>
      )}
    </label>
  );
}
