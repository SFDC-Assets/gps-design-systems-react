/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioCardCollection as _OntarioCardCollection } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';

export type OntarioCardCollectionProps = ComponentProps<typeof _OntarioCardCollection>;

export function OntarioCardCollection(props: OntarioCardCollectionProps) {
  return <_OntarioCardCollection {...props} />;
}
