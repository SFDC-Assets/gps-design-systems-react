/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioAccordion as _OntarioAccordion } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useMemo } from 'react';
import { useOntario } from '../../context/OntarioContext';
import { safeHtml } from '../../utils/safeHtml';

export type OntarioAccordionProps = ComponentProps<typeof _OntarioAccordion>;

type AccordionItem = {
  accordionContentType?: string;
  content?: string;
  [key: string]: unknown;
};

function sanitizeAccordionData(raw: AccordionItem[]): AccordionItem[] {
  return raw.map((item) => {
    if (item.accordionContentType === 'html' && typeof item.content === 'string') {
      return { ...item, content: safeHtml(item.content).__html };
    }
    return item;
  });
}

export function OntarioAccordion(props: OntarioAccordionProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  const accordionData = useMemo(() => {
    const raw = props.accordionData;
    if (raw === undefined) return raw;
    if (typeof raw === 'string') {
      try {
        const parsed: AccordionItem[] = JSON.parse(raw);
        return JSON.stringify(sanitizeAccordionData(parsed));
      } catch {
        return raw;
      }
    }
    if (Array.isArray(raw)) {
      return sanitizeAccordionData(raw as AccordionItem[]);
    }
    return raw;
  }, [props.accordionData]);

  return <_OntarioAccordion {...props} language={language} accordionData={accordionData} />;
}
