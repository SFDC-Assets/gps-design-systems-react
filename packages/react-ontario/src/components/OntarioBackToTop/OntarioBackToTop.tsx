/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioBackToTop as _OntarioBackToTop } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioBackToTopProps = ComponentProps<typeof _OntarioBackToTop>;

export function OntarioBackToTop(props: OntarioBackToTopProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  return <_OntarioBackToTop {...props} language={language} />;
}
