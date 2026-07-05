/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioCard as _OntarioCard } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioCardProps = ComponentProps<typeof _OntarioCard>;

export function OntarioCard(props: OntarioCardProps) {
  const cardLink = props.cardLink != null ? sanitizeHref(props.cardLink as string) : props.cardLink;
  const image = props.image != null ? sanitizeHref(props.image as string) : props.image;

  return <_OntarioCard {...props} cardLink={cardLink} image={image} />;
}
