/*
 * Copyright (c) 2026, Salesforce GPS Accelerators.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioTextarea as _OntarioTextarea } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioTextareaProps = ComponentProps<typeof _OntarioTextarea>;

export function OntarioTextarea(props: OntarioTextareaProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  const textareaOnChange = props.textareaOnChange ?? props.onTextareaChange;

  return <_OntarioTextarea {...props} language={language} textareaOnChange={textareaOnChange} />;
}
