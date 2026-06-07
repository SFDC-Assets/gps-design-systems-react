import type { ReactNode } from 'react';
import { useId } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface CriticalAlertAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface CriticalAlertProps {
  heading: string;
  children: ReactNode;
  actions?: CriticalAlertAction[];
  headingLevel?: 2 | 3 | 4;
  id?: string;
  className?: string;
}

export function CriticalAlert({
  heading,
  children,
  actions,
  headingLevel = 2,
  id,
  className,
}: CriticalAlertProps) {
  const generatedId = useId();
  const headingId = id ? `${id}-heading` : generatedId;
  const HeadingTag = `h${headingLevel}` as 'h2' | 'h3' | 'h4';

  return (
    <div
      className={['usa-critical-alert', className].filter(Boolean).join(' ')}
      role="alert"
      aria-labelledby={headingId}
    >
      <svg
        className="usa-icon"
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 24 24"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
      </svg>
      <div className="usa-critical-alert__body">
        <HeadingTag id={headingId} className="usa-critical-alert__heading">
          {heading}
        </HeadingTag>
        <div className="usa-critical-alert__content">{children}</div>
        {actions && actions.length > 0 && (
          <div className="usa-critical-alert__actions">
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
      </div>
    </div>
  );
}
