/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useState, type ReactNode } from 'react';
import React from 'react';
import { safeHtml } from '../../utils/safeHtml';
import { useI18n } from '../../hooks/useI18n';

export type AlertVariant =
  | 'info'
  | 'warning'
  | 'error'
  | 'success'
  | 'emergency';
export type HeadingLevel = 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  heading?: string;
  /**
   * Markdown-rendered HTML for the alert body. Sanitized via DOMPurify before
   * rendering. Use only admin-authored content — never raw user input.
   */
  body?: string;
  slim?: boolean;
  noIcon?: boolean;
  variant?: AlertVariant;
  headingLevel?: HeadingLevel;
  /** When true a close button is rendered. The alert removes itself on click. */
  allowClose?: boolean;
  /** Accessible label for the close button. */
  closeAriaLabel?: string;
  /** Called when the user dismisses the alert. */
  onClose?: () => void;
  children?: ReactNode;
}

const VALID_VARIANTS = new Set<AlertVariant>([
  'info',
  'warning',
  'error',
  'success',
  'emergency',
]);
const VALID_HEADINGS = new Set<HeadingLevel>(['h2', 'h3', 'h4', 'h5', 'h6']);

export function Alert({
  heading = '',
  body = '',
  slim = false,
  noIcon = false,
  variant = 'info',
  headingLevel = 'h4',
  allowClose = false,
  closeAriaLabel: closeAriaLabelProp,
  onClose,
  children,
  className: classNameProp,
  ...rest
}: AlertProps) {
  const { t } = useI18n();
  const closeAriaLabel = closeAriaLabelProp ?? t('alert.closeAriaLabel');
  const [closed, setClosed] = useState(false);

  const resolvedVariant: AlertVariant = VALID_VARIANTS.has(variant)
    ? variant
    : 'info';
  const resolvedLevel: HeadingLevel = VALID_HEADINGS.has(headingLevel)
    ? headingLevel
    : 'h4';

  // "error" and "emergency" are urgent — announce immediately (assertive).
  // Other variants use "status" (polite) so they don't interrupt speech.
  const role =
    resolvedVariant === 'error' || resolvedVariant === 'emergency'
      ? 'alert'
      : 'status';

  const className = [
    'usa-alert',
    `usa-alert--${resolvedVariant}`,
    slim ? 'usa-alert--slim' : '',
    noIcon ? 'usa-alert--no-icon' : '',
    classNameProp,
  ]
    .filter(Boolean)
    .join(' ');

  const HeadingTag = resolvedLevel;

  if (closed) return null;

  function handleClose() {
    setClosed(true);
    onClose?.();
  }

  return (
    <div className={className} role={role} {...rest}>
      <div className="usa-alert__body">
        {heading && (
          <HeadingTag className="usa-alert__heading">{heading}</HeadingTag>
        )}
        {body && (
          <p
            className="usa-alert__text"
            // safeHtml() runs DOMPurify before handing to React
            dangerouslySetInnerHTML={safeHtml(body)}
          />
        )}
        {children}
      </div>
      {allowClose && (
        <button
          className="usa-alert__close"
          aria-label={closeAriaLabel}
          type="button"
          onClick={handleClose}
        />
      )}
    </div>
  );
}
