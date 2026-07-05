/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';

export interface FormProps {
  children?: ReactNode;
  /** Mirrors the native noValidate attribute — disables browser built-in validation UI. Defaults to true so validation messages come from this library's components only. */
  noValidate?: boolean;
  onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
  className?: string;
  id?: string;
}

/** Thin wrapper that applies `usa-form` and defaults `noValidate` to true. */
export function Form({
  children,
  noValidate = true,
  onSubmit,
  className,
  id,
}: FormProps) {
  return (
    <form
      className={['usa-form', className].filter(Boolean).join(' ')}
      noValidate={noValidate}
      onSubmit={onSubmit}
      id={id}
    >
      {children}
    </form>
  );
}
