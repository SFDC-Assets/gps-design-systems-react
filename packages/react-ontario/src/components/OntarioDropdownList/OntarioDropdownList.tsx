/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioDropdownList as _OntarioDropdownList } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioDropdownListProps = ComponentProps<typeof _OntarioDropdownList>;

export function OntarioDropdownList(props: OntarioDropdownListProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  const dropdownOnChange = props.dropdownOnChange ?? props.onDropdownChange;

  return <_OntarioDropdownList {...props} language={language} dropdownOnChange={dropdownOnChange} />;
}
