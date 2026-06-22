/*
 * Copyright (c) 2026, Salesforce GPS Accelerators.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioRadioButtons as _OntarioRadioButtons } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';

export type OntarioRadioButtonsProps = ComponentProps<typeof _OntarioRadioButtons>;

export function OntarioRadioButtons(props: OntarioRadioButtonsProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  return (
    <_OntarioRadioButtons
      {...props}
      language={language}
      radioOnChange={props.onRadioChange}
    />
  );
}
