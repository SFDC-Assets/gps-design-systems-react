/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioHintExpander as _OntarioHintExpander } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';
import { safeHtml } from '../../utils/safeHtml';

export type OntarioHintExpanderProps = ComponentProps<typeof _OntarioHintExpander>;

export function OntarioHintExpander(props: OntarioHintExpanderProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;
  const body = safeHtml(props.body ?? '').__html;

  return <_OntarioHintExpander {...props} language={language} body={body} />;
}
