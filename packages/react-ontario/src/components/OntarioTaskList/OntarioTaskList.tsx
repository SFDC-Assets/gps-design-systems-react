/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioTaskList as _OntarioTaskList } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioTaskListProps = ComponentProps<typeof _OntarioTaskList>;

export function OntarioTaskList(props: OntarioTaskListProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  return <_OntarioTaskList {...props} language={language} />;
}
