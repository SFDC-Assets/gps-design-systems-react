/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioBadge as _OntarioBadge } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';

export type OntarioBadgeProps = ComponentProps<typeof _OntarioBadge>;

export function OntarioBadge(props: OntarioBadgeProps) {
  return <_OntarioBadge {...props} />;
}
