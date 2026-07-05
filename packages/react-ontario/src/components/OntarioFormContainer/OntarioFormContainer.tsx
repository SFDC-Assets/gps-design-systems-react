/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioFormContainer as _OntarioFormContainer } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';

export type OntarioFormContainerProps = ComponentProps<typeof _OntarioFormContainer>;

export function OntarioFormContainer(props: OntarioFormContainerProps) {
  return <_OntarioFormContainer {...props} />;
}
