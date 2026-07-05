/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioDateInput as _OntarioDateInput } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioDateInputProps = ComponentProps<typeof _OntarioDateInput> & {
  onDateChange?: ComponentProps<typeof _OntarioDateInput>['inputOnInput'];
};

export function OntarioDateInput({ onDateChange, ...props }: OntarioDateInputProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  return (
    <_OntarioDateInput
      {...props}
      language={language}
      inputOnInput={onDateChange ?? props.inputOnInput}
    />
  );
}
