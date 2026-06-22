/*
 * Copyright (c) 2026, Salesforce GPS Accelerators.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioHeaderMenuTabs as _OntarioHeaderMenuTabs } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useOntario } from '../../context/OntarioContext';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioHeaderMenuTabsProps = ComponentProps<typeof _OntarioHeaderMenuTabs>;

export function OntarioHeaderMenuTabs(props: OntarioHeaderMenuTabsProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  let menuItems = props.menuItems;
  if (menuItems != null) {
    const parsed: unknown = typeof menuItems === 'string' ? JSON.parse(menuItems) : menuItems;
    const sanitized = (parsed as Array<Record<string, unknown>>).map((item) => ({
      ...item,
      href: item.href != null ? sanitizeHref(item.href as string) : item.href,
    }));
    menuItems = typeof props.menuItems === 'string' ? JSON.stringify(sanitized) : (sanitized as typeof menuItems);
  }

  return <_OntarioHeaderMenuTabs {...props} menuItems={menuItems} language={language} />;
}
