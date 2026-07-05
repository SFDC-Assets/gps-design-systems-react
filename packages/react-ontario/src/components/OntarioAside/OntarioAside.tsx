/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioAside as _OntarioAside } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { safeHtml } from '../../utils/safeHtml';

export type OntarioAsideProps = ComponentProps<typeof _OntarioAside>;

export function OntarioAside(props: OntarioAsideProps) {
  const headingContent =
    props.headingContentType === 'html' && typeof props.headingContent === 'string'
      ? safeHtml(props.headingContent).__html
      : props.headingContent;

  return <_OntarioAside {...props} headingContent={headingContent} />;
}
