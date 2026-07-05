/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode, Children } from 'react';
import { type ButtonVariant } from '../Button/Button';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface ButtonGroupItem {
  label?: string;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  disabled?: boolean;
  ariaLabel?: string;
  variant?: ButtonVariant;
}

export interface ButtonGroupProps {
  /** JSON string or pre-parsed array of ButtonGroupItem. */
  items?: string | ButtonGroupItem[];
  segmented?: boolean;
  /**
   * React children alternative to items. When children are provided and items
   * is empty/default, each child is wrapped in a usa-button-group__item <li>.
   * items takes precedence when both are provided.
   */
  children?: ReactNode;
}

const VARIANT_CLASS: Record<string, string> = {
  default: 'usa-button',
  secondary: 'usa-button usa-button--secondary',
  'accent-cool': 'usa-button usa-button--accent-cool',
  'accent-warm': 'usa-button usa-button--accent-warm',
  base: 'usa-button usa-button--base',
  outline: 'usa-button usa-button--outline',
  'outline-inverse': 'usa-button usa-button--outline usa-button--inverse',
  unstyled: 'usa-button usa-button--unstyled',
};

function parseItems(raw: string | ButtonGroupItem[]): ButtonGroupItem[] {
  if (Array.isArray(raw)) return raw;
  try {
    const parsed: unknown = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? (parsed as ButtonGroupItem[]) : [];
  } catch {
    return [];
  }
}

export function ButtonGroup({
  items = '[]',
  segmented = false,
  children,
}: ButtonGroupProps) {
  const parsedItems = parseItems(items);
  const useChildren = parsedItems.length === 0 && Children.count(children) > 0;

  const className = [
    'usa-button-group',
    segmented ? 'usa-button-group--segmented' : '',
  ]
    .filter(Boolean)
    .join(' ');

  if (useChildren) {
    return (
      <ul className={className}>
        {Children.map(children, (child, i) => (
          <li key={i} className="usa-button-group__item">
            {child}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={className}>
      {parsedItems.filter((btn) => btn.label || btn.ariaLabel).map((btn, i) => {
        const variant = btn.variant || 'default';
        const computedClass = VARIANT_CLASS[variant] ?? VARIANT_CLASS.default;
        const isLink = Boolean(btn.href);
        return (
          <li key={btn.label ?? String(i)} className="usa-button-group__item">
            {isLink ? (
              <a
                className={computedClass}
                href={sanitizeHref(btn.href)}
                aria-label={btn.ariaLabel || undefined}
                aria-disabled={btn.disabled ? 'true' : undefined}
              >
                {btn.label}
              </a>
            ) : (
              <button
                className={computedClass}
                type={btn.type || 'button'}
                disabled={btn.disabled}
                aria-label={btn.ariaLabel || undefined}
              >
                {btn.label}
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
