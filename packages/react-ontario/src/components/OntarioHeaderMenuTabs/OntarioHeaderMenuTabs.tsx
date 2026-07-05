/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioHeaderMenuTabs as _OntarioHeaderMenuTabs } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useMemo } from 'react';
import { useOntario } from '../../context/OntarioContext';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioHeaderMenuTabsProps = ComponentProps<typeof _OntarioHeaderMenuTabs>;

export function OntarioHeaderMenuTabs(props: OntarioHeaderMenuTabsProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  const menuItems = useMemo(() => {
    const raw = props.menuItems;
    if (raw == null) return raw;
    const parsed: unknown = typeof raw === 'string' ? JSON.parse(raw) : raw;
    const sanitized = (parsed as Array<Record<string, unknown>>).map((item) => ({
      ...item,
      href: item.href != null ? sanitizeHref(item.href as string) : item.href,
    }));
    return typeof raw === 'string' ? JSON.stringify(sanitized) : (sanitized as typeof raw);
  }, [props.menuItems]);

  return <_OntarioHeaderMenuTabs {...props} menuItems={menuItems} language={language} />;
}
