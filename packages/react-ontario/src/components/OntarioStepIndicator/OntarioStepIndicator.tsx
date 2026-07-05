/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioStepIndicator as _OntarioStepIndicator } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioStepIndicatorProps = ComponentProps<typeof _OntarioStepIndicator>;

export function OntarioStepIndicator(props: OntarioStepIndicatorProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  const backButtonUrl = props.backButtonUrl != null ? sanitizeHref(props.backButtonUrl) : props.backButtonUrl;

  return <_OntarioStepIndicator {...props} language={language} backButtonUrl={backButtonUrl} />;
}
