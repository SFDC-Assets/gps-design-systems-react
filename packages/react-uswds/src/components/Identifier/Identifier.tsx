/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface IdentifierLink {
  label: string;
  href: string;
}

export interface IdentifierProps {
  mastheadAriaLabel?: string;
  domain?: string;
  parentAgencyName?: string;
  parentAgencyLogoSrc?: string;
  parentAgencyUrl?: string;
  identityAriaLabel?: string;
  identityPrefix?: string;
  requiredLinksAriaLabel?: string;
  requiredLinks?: IdentifierLink[];
  showUsagov?: boolean;
  usagovAriaLabel?: string;
  usagovDescription?: string;
  usagovLinkLabel?: string;
  usagovLinkUrl?: string;
}

export function Identifier({
  mastheadAriaLabel = 'Agency identifier',
  domain = '',
  parentAgencyName = '',
  parentAgencyLogoSrc = '',
  parentAgencyUrl = '/',
  identityAriaLabel = 'Agency description',
  identityPrefix = 'A website of the',
  requiredLinksAriaLabel = 'Important links',
  requiredLinks = [],
  showUsagov = true,
  usagovAriaLabel = 'U.S. government information and services',
  usagovDescription = 'Looking for U.S. government information and services?',
  usagovLinkLabel = 'Visit USA.gov',
  usagovLinkUrl = 'https://www.usa.gov/',
}: IdentifierProps) {
  return (
    <div className="usa-identifier">
      <section
        className="usa-identifier__section usa-identifier__section--masthead"
        aria-label={mastheadAriaLabel}
      >
        <div className="usa-identifier__container">
          {parentAgencyLogoSrc && (
            <div className="usa-identifier__logos">
              <a href={sanitizeHref(parentAgencyUrl)} className="usa-identifier__logo">
                <img
                  className="usa-identifier__logo-img"
                  src={parentAgencyLogoSrc}
                  alt={`${parentAgencyName} logo`}
                />
              </a>
            </div>
          )}
          <section
            className="usa-identifier__identity"
            aria-label={identityAriaLabel}
          >
            <p className="usa-identifier__identity-domain">{domain}</p>
            {parentAgencyName && (
              <p className="usa-identifier__identity-disclaimer">
                <span aria-hidden="true">{identityPrefix} </span>
                <a href={sanitizeHref(parentAgencyUrl)}>{parentAgencyName}</a>.
              </p>
            )}
          </section>
        </div>
      </section>
      <nav
        className="usa-identifier__section usa-identifier__section--required-links"
        aria-label={requiredLinksAriaLabel}
      >
        <div className="usa-identifier__container">
          <ul className="usa-identifier__required-links-list">
            {requiredLinks.map((link, i) => (
              <li key={i} className="usa-identifier__required-links-item">
                <a
                  href={sanitizeHref(link.href)}
                  className="usa-identifier__required-link usa-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      {showUsagov && (
        <section
          className="usa-identifier__section usa-identifier__section--usagov"
          aria-label={usagovAriaLabel}
        >
          <div className="usa-identifier__container">
            <div className="usa-identifier__usagov-description">
              {usagovDescription}
            </div>
            <a href={sanitizeHref(usagovLinkUrl)} className="usa-link">
              {usagovLinkLabel}
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
