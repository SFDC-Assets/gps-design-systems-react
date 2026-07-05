/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { useState, useRef, type ReactNode } from 'react';
import React from 'react';
import { safeHtml } from '../../utils/safeHtml';
import { useI18n } from '../../hooks/useI18n';

export type SiteAlertVariant = 'info' | 'warning' | 'emergency';

export interface SiteAlertProps extends React.HTMLAttributes<HTMLElement> {
  ariaLabel?: string;
  heading?: string;
  /**
   * Markdown-rendered HTML for the alert body. Sanitized via DOMPurify before
   * rendering. Use only admin-authored content — never raw user input.
   */
  body?: string;
  slim?: boolean;
  noIcon?: boolean;
  dismissible?: boolean;
  variant?: SiteAlertVariant;
  /** Fired when the user dismisses the alert. */
  onUswdsdismiss?: () => void;
  children?: ReactNode;
}

const VALID_VARIANTS = new Set<SiteAlertVariant>([
  'info',
  'warning',
  'emergency',
]);

export function SiteAlert({
  ariaLabel = 'Site alert',
  heading = '',
  body = '',
  slim = false,
  noIcon = false,
  dismissible = false,
  variant = 'info',
  onUswdsdismiss,
  children,
  className: classNameProp,
  ...rest
}: SiteAlertProps) {
  const { t } = useI18n();
  const resolvedVariant: SiteAlertVariant = VALID_VARIANTS.has(variant)
    ? variant
    : 'info';

  const [dismissed, setDismissed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // "warning" and "emergency" are urgent — announce immediately (assertive).
  // "info" uses polite so it doesn't interrupt ongoing speech.
  const liveRole = resolvedVariant === 'info' ? 'status' : 'alert';

  const sectionClassName = [
    'usa-site-alert',
    `usa-site-alert--${resolvedVariant}`,
    slim ? 'usa-site-alert--slim' : '',
    noIcon ? 'usa-site-alert--no-icon' : '',
    classNameProp,
  ]
    .filter(Boolean)
    .join(' ');

  function handleDismiss() {
    // Move focus to the section before removing the dismiss button from the DOM.
    // Without this, focus drops to <body> when the button unmounts.
    sectionRef.current?.focus();
    setDismissed(true);
    onUswdsdismiss?.();
  }

  // Use aria-live + aria-atomic on the outer wrapper rather than role="alert"/
  // role="status" so that when the alert is dismissed the empty live region
  // does not linger with an active assertive role, which can cause spurious AT
  // announcements or suppress future alerts in the same region.
  const ariaLive = resolvedVariant === 'info' ? 'polite' : 'assertive';

  return (
    <div aria-live={ariaLive} aria-atomic="true">
      {!dismissed && (
        <section
          ref={sectionRef}
          className={sectionClassName}
          role={liveRole}
          aria-label={ariaLabel}
          tabIndex={-1}
          {...rest}
        >
          <div className="usa-alert">
            <div className="usa-alert__body">
              {heading && <h2 className="usa-alert__heading">{heading}</h2>}
              {body && (
                <p
                  className="usa-alert__text"
                  dangerouslySetInnerHTML={safeHtml(body)}
                />
              )}
              {children}
            </div>
            {dismissible && (
              <button
                type="button"
                className="usa-button usa-button--unstyled usa-site-alert__close-button"
                aria-label={t('siteAlert.closeAriaLabel')}
                onClick={handleDismiss}
              >
                <span aria-hidden="true">×</span>
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
