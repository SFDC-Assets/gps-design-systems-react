/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioFooter as _OntarioFooter } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioFooterProps = ComponentProps<typeof _OntarioFooter>;

export function OntarioFooter(props: OntarioFooterProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  return <_OntarioFooter {...props} language={language} />;
}
