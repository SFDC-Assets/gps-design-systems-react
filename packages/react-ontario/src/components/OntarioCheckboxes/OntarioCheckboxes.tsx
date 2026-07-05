/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioCheckboxes as _OntarioCheckboxes } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioCheckboxesProps = ComponentProps<typeof _OntarioCheckboxes>;

export function OntarioCheckboxes(props: OntarioCheckboxesProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  return <_OntarioCheckboxes {...props} language={language} />;
}
