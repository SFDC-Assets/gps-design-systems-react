/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';

export interface FormGroupProps {
  children?: ReactNode;
  /** When true, renders with the `usa-form-group--error` modifier. */
  error?: boolean;
  className?: string;
}

/**
 * Wraps a form field (label + input + hint + error) in `usa-form-group`.
 * Required by USWDS for proper error-state styling and spacing.
 *
 * This component is the standalone export counterpart to the inline
 * label/hint/error wiring built into individual field components. Use it
 * when assembling custom layouts where the built-in wiring is insufficient.
 */
export function FormGroup({ children, error = false, className }: FormGroupProps) {
  const classes = [
    'usa-form-group',
    error ? 'usa-form-group--error' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return <div className={classes}>{children}</div>;
}
