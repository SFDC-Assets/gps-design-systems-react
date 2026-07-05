/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import React from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface HeroProps extends React.HTMLAttributes<HTMLElement> {
  /** Alternate highlighted text displayed above the main heading. */
  callout?: string;
  /** Main hero heading text. */
  heading?: string;
  /** Paragraph body text beneath the heading. */
  paragraph?: string;
  /** Call-to-action button label. Omit to hide the button. */
  buttonText?: string;
  /** Call-to-action button href. */
  buttonHref?: string;
  /** Accessible label for the <section> landmark. */
  ariaLabel?: string;
}

export function Hero({
  callout = '',
  heading = '',
  paragraph = '',
  buttonText = '',
  buttonHref = '',
  ariaLabel = 'Introduction',
  className: classNameProp,
  ...rest
}: HeroProps) {
  const className = ['usa-hero', classNameProp].filter(Boolean).join(' ');

  return (
    <section className={className} aria-label={ariaLabel} {...rest}>
      <div className="grid-container">
        <div className="usa-hero__callout">
          <h1 className="usa-hero__heading">
            {callout && (
              <span className="usa-hero__heading--alt">{callout}</span>
            )}
            {heading}
          </h1>
          {paragraph && <p>{paragraph}</p>}
          {buttonText && (
            <a className="usa-button" href={sanitizeHref(buttonHref)}>
              {buttonText}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
