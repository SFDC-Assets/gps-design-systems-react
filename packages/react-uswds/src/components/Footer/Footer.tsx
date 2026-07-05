/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';

export type FooterVariant = 'medium' | 'big' | 'slim';

export interface FooterProps {
  variant?: FooterVariant;
  returnToTopLabel?: string;
  showReturnToTop?: boolean;
  /** Rendered into the primary-section slot. */
  primary?: ReactNode;
  /** Rendered into the secondary-section slot. */
  secondary?: ReactNode;
}

const VALID_VARIANTS = new Set<FooterVariant>(['medium', 'big', 'slim']);

export function Footer({
  variant = 'medium',
  returnToTopLabel = 'Return to top',
  showReturnToTop = false,
  primary,
  secondary,
}: FooterProps) {
  const resolvedVariant: FooterVariant = VALID_VARIANTS.has(variant)
    ? variant
    : 'medium';

  const className = [
    'usa-footer',
    resolvedVariant === 'big' ? 'usa-footer--big' : '',
    resolvedVariant === 'slim' ? 'usa-footer--slim' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <footer className={className}>
      {showReturnToTop && (
        <div className="grid-container usa-footer__return-to-top">
          <a href="#">{returnToTopLabel}</a>
        </div>
      )}
      <div className="usa-footer__primary-section">
        {primary}
      </div>
      <div className="usa-footer__secondary-section">
        <div className="grid-container">{secondary}</div>
      </div>
    </footer>
  );
}
