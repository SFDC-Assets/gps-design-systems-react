/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioLoadingIndicator as _OntarioLoadingIndicator } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioLoadingIndicatorProps = ComponentProps<typeof _OntarioLoadingIndicator>;

export function OntarioLoadingIndicator(props: OntarioLoadingIndicatorProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  return <_OntarioLoadingIndicator {...props} language={language} />;
}
