import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface CalloutAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface CalloutProps {
  children: ReactNode;
  variant?: 'info' | 'warning' | 'success' | 'tip';
  heading?: string;
  headingLevel?: 2 | 3 | 4 | 5;
  icon?: ReactNode;
  action?: CalloutAction;
  className?: string;
}

const VARIANT_LABELS: Record<string, string> = {
  info: 'Information callout',
  warning: 'Warning callout',
  success: 'Success callout',
  tip: 'Tip callout',
};

export function Callout({
  children,
  variant,
  heading,
  headingLevel = 3,
  icon,
  action,
  className,
}: CalloutProps) {
  const classes = [
    'usa-callout',
    variant ? `usa-callout--${variant}` : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const HeadingTag = `h${headingLevel}` as 'h2' | 'h3' | 'h4' | 'h5';
  const ariaLabel = !heading && variant ? VARIANT_LABELS[variant] : undefined;

  return (
    <aside className={classes} aria-label={ariaLabel}>
      {icon && <span aria-hidden="true" className="usa-callout__icon">{icon}</span>}
      {heading && (
        <HeadingTag className="usa-callout__heading">{heading}</HeadingTag>
      )}
      <div className="usa-callout__body">{children}</div>
      {action && (
        <div className="usa-callout__action">
          {action.href ? (
            <a href={sanitizeHref(action.href)} className="usa-link">
              {action.label}
            </a>
          ) : (
            <button type="button" className="usa-button" onClick={action.onClick}>
              {action.label}
            </button>
          )}
        </div>
      )}
    </aside>
  );
}
