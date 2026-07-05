/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import React from 'react';
import type { HeadingLevel } from '../Alert/Alert';
import { safeHtml } from '../../utils/safeHtml';

export interface ProcessListItem {
  heading: string;
  body?: string;
}

export interface ProcessListProps extends React.HTMLAttributes<HTMLOListElement> {
  items?: ProcessListItem[];
  headingLevel?: HeadingLevel;
}

const VALID_HEADINGS = new Set<HeadingLevel>(['h2', 'h3', 'h4', 'h5', 'h6']);

export function ProcessList({
  items = [],
  headingLevel = 'h4',
  className: classNameProp,
  ...rest
}: ProcessListProps) {
  const resolvedLevel: HeadingLevel = VALID_HEADINGS.has(headingLevel)
    ? headingLevel
    : 'h4';
  const HeadingTag = resolvedLevel;
  const className = ['usa-process-list', classNameProp].filter(Boolean).join(' ');

  return (
    <ol className={className} {...rest}>
      {items.map((item) => (
        <li key={item.heading} className="usa-process-list__item">
          <HeadingTag className="usa-process-list__heading">
            {item.heading}
          </HeadingTag>
          {item.body && <p dangerouslySetInnerHTML={safeHtml(item.body)} />}
        </li>
      ))}
    </ol>
  );
}
