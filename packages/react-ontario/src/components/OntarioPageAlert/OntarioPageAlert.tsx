/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioPageAlert as _OntarioPageAlert } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { safeHtml } from '../../utils/safeHtml';

export type OntarioPageAlertProps = ComponentProps<typeof _OntarioPageAlert>;

export function OntarioPageAlert(props: OntarioPageAlertProps) {
  const content = props.content != null ? safeHtml(props.content).__html : props.content;

  return <_OntarioPageAlert {...props} content={content} />;
}
