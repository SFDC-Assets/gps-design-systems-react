/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import React from 'react';
import { safeHtml } from '../../utils/safeHtml';

export interface ProseBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * HTML for the prose content. Sanitized via DOMPurify (safeHtml) before rendering.
   * Use only admin-authored content — never raw user input.
   */
  content?: string;
}

export function ProseBlock({ content = '', className: classNameProp, ...rest }: ProseBlockProps) {
  const className = ['usa-prose', classNameProp].filter(Boolean).join(' ');
  const sanitized = safeHtml(content);
  // dangerouslySetInnerHTML is listed last so the spread cannot override it.
  // Consumers who pass dangerouslySetInnerHTML via rest will have it silently
  // discarded — the sanitized output always wins.
  return (
    <div className={className} {...rest} dangerouslySetInnerHTML={sanitized} />
  );
}
