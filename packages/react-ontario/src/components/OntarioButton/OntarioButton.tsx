/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioButton as _OntarioButton } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioButtonProps = ComponentProps<typeof _OntarioButton>;

export function OntarioButton(props: OntarioButtonProps) {
  const href = props.href !== undefined ? sanitizeHref(props.href) : props.href;

  return <_OntarioButton {...props} href={href} />;
}
