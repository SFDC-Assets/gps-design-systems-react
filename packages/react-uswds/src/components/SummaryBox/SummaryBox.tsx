/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';
import React from 'react';
import type { HeadingLevel } from '../Alert/Alert';
import { useUniqueId } from '../../hooks/useUniqueId';
import { safeHtml } from '../../utils/safeHtml';

export interface SummaryBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  heading?: string;
  headingId?: string;
  headingLevel?: HeadingLevel;
  /** HTML string rendered via DOMPurify. Use children for React content. */
  body?: string;
  children?: ReactNode;
}

const VALID_HEADINGS = new Set<HeadingLevel>(['h2', 'h3', 'h4', 'h5', 'h6']);

export function SummaryBox({
  heading = 'Key information',
  headingId,
  headingLevel = 'h3',
  body,
  children,
  className: classNameProp,
  ...rest
}: SummaryBoxProps) {
  const resolvedLevel: HeadingLevel = VALID_HEADINGS.has(headingLevel)
    ? headingLevel
    : 'h3';
  const generatedId = useUniqueId('usa-summary-box-heading');
  const computedHeadingId = headingId || generatedId;
  const HeadingTag = resolvedLevel;

  const className = ['usa-summary-box', classNameProp].filter(Boolean).join(' ');

  return (
    <div
      className={className}
      role="region"
      aria-labelledby={computedHeadingId}
      {...rest}
    >
      <div className="usa-summary-box__body">
        <HeadingTag className="usa-summary-box__heading" id={computedHeadingId}>
          {heading}
        </HeadingTag>
        {body ? (
          <div
            className="usa-summary-box__text"
            dangerouslySetInnerHTML={safeHtml(body)}
          />
        ) : (
          <div className="usa-summary-box__text">{children}</div>
        )}
      </div>
    </div>
  );
}
