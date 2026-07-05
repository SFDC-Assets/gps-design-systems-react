/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioFieldset as _OntarioFieldset } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';

export type OntarioFieldsetProps = ComponentProps<typeof _OntarioFieldset>;

export function OntarioFieldset(props: OntarioFieldsetProps) {
  return <_OntarioFieldset {...props} />;
}
