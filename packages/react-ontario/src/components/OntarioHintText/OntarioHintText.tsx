/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioHintText as _OntarioHintText } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';

export type OntarioHintTextProps = ComponentProps<typeof _OntarioHintText>;

export function OntarioHintText(props: OntarioHintTextProps) {
  return <_OntarioHintText {...props} />;
}
