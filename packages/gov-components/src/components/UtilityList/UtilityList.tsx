import { sanitizeHref } from '../../utils/sanitizeHref';

export interface UtilityLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface UtilityListProps {
  links: UtilityLink[];
  copyright?: string;
  className?: string;
}

export function UtilityList({ links, copyright, className }: UtilityListProps) {
  return (
    <div className={['usa-footer__utility-nav-wrapper', className].filter(Boolean).join(' ')}>
      {links.length > 0 && (
        <nav className="usa-footer__utility-nav" aria-label="Utility navigation">
          <ul className="usa-footer__utility-links">
            {links.map((link, i) => (
              <li key={i}>
                <a
                  href={sanitizeHref(link.href)}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                >
                  {link.label}
                  {link.external && (
                    <span className="usa-sr-only"> (opens in new tab)</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {copyright && (
        <p className="usa-footer__copyright">{copyright}</p>
      )}
    </div>
  );
}
