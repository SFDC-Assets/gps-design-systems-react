/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioSearchBox as _OntarioSearchBox } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioSearchBoxProps = ComponentProps<typeof _OntarioSearchBox>;

export function OntarioSearchBox(props: OntarioSearchBoxProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  return <_OntarioSearchBox {...props} language={language} />;
}
