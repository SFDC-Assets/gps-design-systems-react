/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioCallout as _OntarioCallout } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { safeHtml } from '../../utils/safeHtml';

export type OntarioCalloutProps = ComponentProps<typeof _OntarioCallout>;

export function OntarioCallout(props: OntarioCalloutProps) {
  const content = props.content != null ? safeHtml(props.content).__html : props.content;

  return <_OntarioCallout {...props} content={content} />;
}
