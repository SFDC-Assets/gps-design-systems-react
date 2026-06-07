import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface BackLinkProps {
  href?: string;
  children?: ReactNode;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
}

const CHEVRON = (
  <span aria-hidden="true" className="usa-back-link__icon">&#8249;</span>
);

export function BackLink({ href, children = 'Back', onClick, className }: BackLinkProps) {
  const classes = ['usa-back-link', className].filter(Boolean).join(' ');

  if (href) {
    return (
      <a className={classes} href={sanitizeHref(href)} onClick={onClick}>
        {CHEVRON}
        {children}
      </a>
    );
  }

  const canGoBack = typeof window !== 'undefined' && window.history.length > 1;
  if (!canGoBack) return null;

  function handleClick(e: React.MouseEvent<HTMLButtonElement>) {
    onClick?.(e);
    if (!e.defaultPrevented) {
      window.history.back();
    }
  }

  return (
    <button type="button" className={classes} onClick={handleClick}>
      {CHEVRON}
      {children}
    </button>
  );
}
