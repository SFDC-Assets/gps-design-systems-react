/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useState, type ReactNode } from 'react';
import { useAssets } from '../../hooks/useAssets';
import { useUniqueId } from '../../hooks/useUniqueId';

export type BannerType = 'gov' | 'gov-es' | 'mil' | 'mil-es';

const CONTENT: Record<
  BannerType,
  {
    ariaLabel: string;
    headerText: string;
    actionText: string;
    domainHeading: string;
    domainText: string;
    httpsHeading: string;
    httpsText: string;
  }
> = {
  gov: {
    ariaLabel: 'Website banner',
    headerText: 'A website of the United States government',
    actionText: "Here's how you know",
    domainHeading: 'Official websites use .gov',
    domainText:
      'A .gov website belongs to an official government organization in the United States.',
    httpsHeading: 'Secure .gov websites use HTTPS',
    httpsText:
      "A lock or https:// means you've safely connected to the .gov website. Share sensitive information only on official, secure websites.",
  },
  'gov-es': {
    ariaLabel: 'Banner del sitio web',
    headerText: 'Un sitio del Gobierno de Estados Unidos',
    actionText: 'Así es como usted puede verificarlo',
    domainHeading: 'Los sitios web oficiales usan .gov',
    domainText:
      'Un sitio web .gov pertenece a una organización oficial del Gobierno de Estados Unidos.',
    httpsHeading: 'Los sitios web seguros .gov usan HTTPS',
    httpsText:
      'https:// significa que usted se conectó de forma segura a un sitio web .gov. Comparta información sensible sólo en sitios web oficiales y seguros.',
  },
  mil: {
    ariaLabel: 'Website banner',
    headerText: 'A website of the United States government',
    actionText: "Here's how you know",
    domainHeading: 'Official websites use .mil',
    domainText:
      'A .mil website belongs to an official U.S. Department of Defense organization.',
    httpsHeading: 'Secure .mil websites use HTTPS',
    httpsText:
      "A lock or https:// means you've safely connected to the .mil website. Share sensitive information only on official, secure websites.",
  },
  'mil-es': {
    ariaLabel: 'Banner del sitio web',
    headerText: 'Un sitio del Gobierno de Estados Unidos',
    actionText: 'Así es como usted puede verificarlo',
    domainHeading: 'Los sitios web oficiales usan .mil',
    domainText:
      'Un sitio web .mil pertenece a una organización oficial del Departamento de Defensa de EE. UU.',
    httpsHeading: 'Los sitios web seguros .mil usan HTTPS',
    httpsText:
      'https:// significa que usted se conectó de forma segura a un sitio web .mil. Comparta información sensible sólo en sitios web oficiales y seguros.',
  },
};

const VALID_TYPES = new Set<BannerType>(['gov', 'gov-es', 'mil', 'mil-es']);

export interface BannerProps {
  type?: BannerType;
  /** Override default aria-label for the section. */
  ariaLabel?: string;
  headerText?: string;
  actionText?: string;
  domainHeading?: string;
  domainText?: string;
  httpsHeading?: string;
  httpsText?: string;
  /** Fired when the banner accordion is toggled. */
  onUswdstoggle?: (detail: { open: boolean }) => void;
  children?: ReactNode;
}

export function Banner({
  type,
  ariaLabel = '',
  headerText = '',
  actionText = '',
  domainHeading = '',
  domainText = '',
  httpsHeading = '',
  httpsText = '',
  onUswdstoggle,
  children,
}: BannerProps) {
  const resolvedType: BannerType = type && VALID_TYPES.has(type) ? type : 'gov';
  const c = CONTENT[resolvedType];

  const [isOpen, setIsOpen] = useState(false);
  const contentId = useUniqueId('gov-banner');
  const { flagUrl, dotGovIconUrl, httpsIconUrl } = useAssets();

  function handleToggle() {
    const next = !isOpen;
    setIsOpen(next);
    onUswdstoggle?.({ open: next });
  }

  return (
    <section className="usa-banner" aria-label={ariaLabel || c.ariaLabel}>
      <div className="usa-accordion">
        <header className="usa-banner__header">
          <div className="usa-banner__inner">
            <div className="grid-col-auto">
              <img
                aria-hidden="true"
                className="usa-banner__header-flag"
                src={flagUrl}
                alt=""
              />
            </div>
            <div
              className="grid-col-fill tablet:grid-col-auto"
              aria-hidden="true"
            >
              <p className="usa-banner__header-text">
                {headerText || c.headerText}
              </p>
              <p className="usa-banner__header-action">
                {actionText || c.actionText}
              </p>
            </div>
            <button
              type="button"
              className="usa-accordion__button usa-banner__button"
              aria-expanded={String(isOpen) as 'true' | 'false'}
              aria-controls={contentId}
              onClick={handleToggle}
            >
              <span className="usa-banner__button-text">
                {actionText || c.actionText}
              </span>
            </button>
          </div>
        </header>
        <div
          className="usa-banner__content usa-accordion__content"
          id={contentId}
          hidden={!isOpen}
        >
          <div className="grid-row grid-gap-lg">
            <div className="usa-banner__guidance tablet:grid-col-6">
              <img
                className="usa-banner__icon usa-media-block__img"
                src={dotGovIconUrl}
                alt=""
                aria-hidden="true"
              />
              <div className="usa-media-block__body">
                <p>
                  <strong>{domainHeading || c.domainHeading}</strong>
                  <br />
                  {domainText || c.domainText}
                </p>
              </div>
            </div>
            <div className="usa-banner__guidance tablet:grid-col-6">
              <img
                className="usa-banner__icon usa-media-block__img"
                src={httpsIconUrl}
                alt=""
                aria-hidden="true"
              />
              <div className="usa-media-block__body">
                <p>
                  <strong>{httpsHeading || c.httpsHeading}</strong>
                  <br />
                  {httpsText || c.httpsText}
                </p>
              </div>
            </div>
          </div>
          {children}
        </div>
      </div>
    </section>
  );
}
