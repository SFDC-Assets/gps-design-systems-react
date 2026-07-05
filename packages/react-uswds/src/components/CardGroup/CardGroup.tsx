/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode } from 'react';

export interface CardGroupProps extends React.HTMLAttributes<HTMLUListElement> {
  children?: ReactNode;
}

export function CardGroup({ children, className, ...rest }: CardGroupProps) {
  const classes = ['usa-card-group', className].filter(Boolean).join(' ');
  return <ul className={classes} {...rest}>{children}</ul>;
}
