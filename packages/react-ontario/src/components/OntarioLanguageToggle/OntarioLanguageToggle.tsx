/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioLanguageToggle as _OntarioLanguageToggle } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioLanguageToggleProps = ComponentProps<typeof _OntarioLanguageToggle>;

export function OntarioLanguageToggle(props: OntarioLanguageToggleProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  const url = props.url !== undefined ? sanitizeHref(props.url) : props.url;

  return <_OntarioLanguageToggle {...props} language={language} url={url} />;
}
