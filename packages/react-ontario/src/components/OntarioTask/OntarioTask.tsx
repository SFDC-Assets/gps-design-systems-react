/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioTask as _OntarioTask } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioTaskProps = ComponentProps<typeof _OntarioTask>;

export function OntarioTask(props: OntarioTaskProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  const link = props.link !== undefined ? sanitizeHref(props.link) : props.link;

  return <_OntarioTask {...props} language={language} link={link} />;
}
