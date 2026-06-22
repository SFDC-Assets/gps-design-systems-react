/*
 * Copyright (c) 2026, Salesforce GPS Accelerators.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioCriticalAlert as _OntarioCriticalAlert } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { safeHtml } from '../../utils/safeHtml';

export type OntarioCriticalAlertProps = ComponentProps<typeof _OntarioCriticalAlert>;

export function OntarioCriticalAlert(props: OntarioCriticalAlertProps) {
  const body = safeHtml(props.body ?? '').__html;

  return <_OntarioCriticalAlert {...props} body={body} />;
}
