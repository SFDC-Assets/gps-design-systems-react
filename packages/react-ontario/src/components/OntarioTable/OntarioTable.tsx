/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioTable as _OntarioTable } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';

export type OntarioTableProps = ComponentProps<typeof _OntarioTable>;

export function OntarioTable(props: OntarioTableProps) {
  return <_OntarioTable {...props} />;
}
