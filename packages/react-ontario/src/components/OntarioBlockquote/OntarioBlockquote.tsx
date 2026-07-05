/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioBlockquote as _OntarioBlockquote } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';

export type OntarioBlockquoteProps = ComponentProps<typeof _OntarioBlockquote>;

export function OntarioBlockquote(props: OntarioBlockquoteProps) {
  return <_OntarioBlockquote {...props} />;
}
