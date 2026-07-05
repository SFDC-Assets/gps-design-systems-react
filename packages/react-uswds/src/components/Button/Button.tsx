/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type ButtonVariant =
  | 'default'
  | 'secondary'
  | 'accent-cool'
  | 'accent-warm'
  | 'base'
  | 'outline'
  | 'outline-inverse'
  | 'unstyled';

export type ButtonSize = '' | 'big';
export type ButtonType = 'button' | 'submit' | 'reset';

export interface ButtonProps {
  label?: string;
  /**
   * SECURITY: href renders into an <a href> attribute. Callers must supply
   * relative paths or known safe URLs — never raw URL parameters or
   * caller-supplied external URLs without validation.
   */
  href?: string;
  type?: ButtonType;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  ariaLabel?: string;
  children?: ReactNode;
  onClick?: (event: React.MouseEvent) => void;
}

const VALID_VARIANTS = new Set<ButtonVariant>([
  'default',
  'secondary',
  'accent-cool',
  'accent-warm',
  'base',
  'outline',
  'outline-inverse',
  'unstyled',
]);

const VALID_SIZES = new Set<ButtonSize>(['', 'big']);

export function Button({
  label = '',
  href = '',
  type = 'button',
  variant = 'default',
  size = '',
  disabled = false,
  ariaLabel,
  children,
  onClick,
}: ButtonProps) {
  const resolvedVariant: ButtonVariant = VALID_VARIANTS.has(variant)
    ? variant
    : 'default';
  const resolvedSize: ButtonSize = VALID_SIZES.has(size) ? size : '';

  const className = [
    'usa-button',
    resolvedVariant !== 'default' ? `usa-button--${resolvedVariant}` : '',
    resolvedSize ? `usa-button--${resolvedSize}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const isLink = Boolean(href);

  function handleDisabledLinkClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (disabled) {
      event.preventDefault();
    }
    onClick?.(event);
  }

  if (isLink) {
    return (
      <a
        className={className}
        href={sanitizeHref(href)}
        aria-label={ariaLabel || undefined}
        aria-disabled={disabled ? 'true' : undefined}
        onClick={handleDisabledLinkClick}
      >
        {label}
        {children}
      </a>
    );
  }

  return (
    <button
      className={className}
      type={type}
      disabled={disabled}
      aria-label={ariaLabel || undefined}
      onClick={onClick}
    >
      {label}
      {children}
    </button>
  );
}
