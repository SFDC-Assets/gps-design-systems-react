/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioCriticalAlert as _OntarioCriticalAlert } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { safeHtml } from '../../utils/safeHtml';

export type OntarioCriticalAlertProps = ComponentProps<typeof _OntarioCriticalAlert>;

export function OntarioCriticalAlert(props: OntarioCriticalAlertProps) {
  const content = typeof props.content === 'string'
    ? safeHtml(props.content).__html
    : props.content;

  return <_OntarioCriticalAlert {...props} content={content} />;
}
