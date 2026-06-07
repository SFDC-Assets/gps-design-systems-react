import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface LoginProvider {
  id: string;
  label: string;
  href: string;
  description?: string;
  icon?: ReactNode;
  recommended?: boolean;
}

export interface LoginLinkProps {
  providers: LoginProvider[];
  heading?: string;
  description?: string;
  returnTo?: string;
  className?: string;
}

export function LoginLink({
  providers,
  heading = 'Sign in',
  description,
  returnTo,
  className,
}: LoginLinkProps) {
  function buildHref(baseHref: string): string {
    if (!returnTo) return sanitizeHref(baseHref);
    const sep = baseHref.includes('?') ? '&' : '?';
    return sanitizeHref(`${baseHref}${sep}returnTo=${encodeURIComponent(returnTo)}`);
  }

  return (
    <div className={['usa-login-link', className].filter(Boolean).join(' ')}>
      {heading && <h2 className="usa-login-link__heading">{heading}</h2>}
      {description && <p className="usa-login-link__description">{description}</p>}
      {providers.length > 0 && <ul className="usa-login-link__providers">
        {providers.map((provider) => (
          <li key={provider.id} className="usa-login-link__provider">
            <a
              href={buildHref(provider.href)}
              className="usa-login-link__link"
            >
              {provider.icon && (
                <span aria-hidden="true" className="usa-login-link__icon">
                  {provider.icon}
                </span>
              )}
              <span className="usa-login-link__label">{provider.label}</span>
              {provider.recommended && (
                <span className="usa-tag usa-login-link__recommended">Recommended</span>
              )}
              {provider.description && (
                <span className="usa-login-link__provider-desc">{provider.description}</span>
              )}
              <span aria-hidden="true" className="usa-login-link__chevron">›</span>
            </a>
          </li>
        ))}
      </ul>}
    </div>
  );
}
