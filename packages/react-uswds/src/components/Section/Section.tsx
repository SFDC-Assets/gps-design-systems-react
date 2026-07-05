/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';
import React from 'react';

export type SectionBackground = '' | 'dark' | 'light';

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Background colour variant. Defaults to none (white). */
  background?: SectionBackground;
  children?: ReactNode;
}

const VALID_BACKGROUNDS = new Set<SectionBackground>(['', 'dark', 'light']);

export function Section({ background = '', children, className: classNameProp, ...rest }: SectionProps) {
  const resolvedBackground: SectionBackground = VALID_BACKGROUNDS.has(background)
    ? background
    : '';

  const classNames = [
    'usa-section',
    resolvedBackground === 'dark' ? 'usa-section--dark' : '',
    resolvedBackground === 'light' ? 'usa-section--light' : '',
    classNameProp,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={classNames} {...rest}>
      <div className="grid-container">{children}</div>
    </section>
  );
}
