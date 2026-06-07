import { useEffect, useId, useRef } from 'react';
import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface ConfirmationAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface ConfirmationPanelProps {
  heading: string;
  referenceNumber?: string;
  referenceLabel?: string;
  body?: string;
  actions?: ConfirmationAction[];
  printable?: boolean;
  children?: ReactNode;
  className?: string;
}

export function ConfirmationPanel({
  heading,
  referenceNumber,
  referenceLabel = 'Your reference number',
  body,
  actions,
  printable,
  children,
  className,
}: ConfirmationPanelProps) {
  const headingId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const rootClasses = ['usa-confirmation-panel', className].filter(Boolean).join(' ');

  return (
    <section className={rootClasses} aria-labelledby={headingId}>
      <h1
        id={headingId}
        ref={headingRef}
        className="usa-confirmation-panel__heading"
        tabIndex={-1}
      >
        {heading}
      </h1>

      {referenceNumber && (
        <div className="usa-confirmation-panel__reference">
          <dl>
            <dt>{referenceLabel}</dt>
            <dd className="usa-confirmation-panel__reference-number">{referenceNumber}</dd>
          </dl>
        </div>
      )}

      {body && (
        <div className="usa-confirmation-panel__body">
          <p>{body}</p>
        </div>
      )}

      {children}

      {actions && actions.length > 0 && (
        <div className="usa-confirmation-panel__actions">
          {actions.map((action, i) =>
            action.href ? (
              <a key={i} href={sanitizeHref(action.href)} className="usa-button">
                {action.label}
              </a>
            ) : (
              <button key={i} type="button" className="usa-button" onClick={action.onClick}>
                {action.label}
              </button>
            )
          )}
        </div>
      )}

      {printable && (
        <div className="usa-confirmation-panel__print">
          <button
            type="button"
            className="usa-button usa-button--unstyled"
            onClick={() => window.print()}
          >
            Print this page
          </button>
        </div>
      )}
    </section>
  );
}
