import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface MastheadUtilityLink {
  label: string;
  href: string;
  icon?: ReactNode;
}

export interface MastheadProps {
  logoSrc: string;
  logoAlt: string;
  agencyName: string;
  agencyHref?: string;
  tagline?: string;
  utilityLinks?: MastheadUtilityLink[];
  className?: string;
}

export function Masthead({
  logoSrc,
  logoAlt,
  agencyName,
  agencyHref = '/',
  tagline,
  utilityLinks,
  className,
}: MastheadProps) {
  const hasUtilityLinks = utilityLinks && utilityLinks.length > 0;
  const linkAriaLabel = logoAlt === '' ? `${agencyName} home` : undefined;

  return (
    <header className={['usa-masthead', className].filter(Boolean).join(' ')}>
      <div className="usa-masthead__logo">
        <a
          href={sanitizeHref(agencyHref)}
          aria-label={linkAriaLabel}
        >
          {/* When logoAlt="" the img is decorative; the wrapping <a aria-label> provides the name */}
          <img
            src={logoSrc}
            alt={logoAlt}
            className="usa-masthead__logo-img"
          />
          <span className="usa-masthead__agency-name">{agencyName}</span>
        </a>
        {tagline && (
          <p className="usa-masthead__tagline">{tagline}</p>
        )}
      </div>
      {hasUtilityLinks && (
        <nav className="usa-masthead__utility-nav" aria-label="Utility navigation">
          <ul className="usa-masthead__utility-links">
            {utilityLinks!.map((link, i) => (
              <li key={i}>
                <a href={sanitizeHref(link.href)}>
                  {link.icon && (
                    <span aria-hidden="true" className="usa-masthead__utility-icon">
                      {link.icon}
                    </span>
                  )}
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
