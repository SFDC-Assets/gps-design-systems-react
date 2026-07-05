/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioInput as _OntarioInput } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioInputProps = ComponentProps<typeof _OntarioInput>;

export function OntarioInput(props: OntarioInputProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  const inputOnChange = props.inputOnChange ?? props.onInputChange;

  return <_OntarioInput {...props} language={language} inputOnChange={inputOnChange} />;
}
