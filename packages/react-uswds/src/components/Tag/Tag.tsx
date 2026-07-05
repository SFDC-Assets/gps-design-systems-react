/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import React from 'react';

export type TagVariant = '' | 'big';

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  label?: string;
  variant?: TagVariant;
}

const VALID_VARIANTS = new Set<TagVariant>(['', 'big']);

export function Tag({ label = '', variant = '', className: classNameProp, ...rest }: TagProps) {
  const resolvedVariant: TagVariant = VALID_VARIANTS.has(variant)
    ? variant
    : '';

  const className = ['usa-tag', resolvedVariant === 'big' ? 'usa-tag--big' : '', classNameProp]
    .filter(Boolean)
    .join(' ');

  return <span className={className} {...rest}>{label}</span>;
}
