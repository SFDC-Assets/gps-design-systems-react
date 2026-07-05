/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface SkipnavProps {
  href?: string;
  label?: string;
}

export function Skipnav({
  href = '#main-content',
  label = 'Skip to main content',
}: SkipnavProps) {
  return (
    <a className="usa-skipnav" href={sanitizeHref(href)}>
      {label}
    </a>
  );
}
