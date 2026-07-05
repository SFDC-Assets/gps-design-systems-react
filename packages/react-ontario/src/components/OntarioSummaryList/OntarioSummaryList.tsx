/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioSummaryList as _OntarioSummaryList } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioSummaryListProps = ComponentProps<typeof _OntarioSummaryList>;

export function OntarioSummaryList(props: OntarioSummaryListProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  const actionUrl = props.actionUrl != null ? sanitizeHref(props.actionUrl) : props.actionUrl;

  return <_OntarioSummaryList {...props} language={language} actionUrl={actionUrl} />;
}
