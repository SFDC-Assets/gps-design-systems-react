/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioHeaderOverflowMenu as _OntarioHeaderOverflowMenu } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useMemo } from 'react';
import { useOntario } from '../../context/OntarioContext';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioHeaderOverflowMenuProps = ComponentProps<typeof _OntarioHeaderOverflowMenu>;

export function OntarioHeaderOverflowMenu(props: OntarioHeaderOverflowMenuProps) {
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

  return <_OntarioHeaderOverflowMenu {...props} menuItems={menuItems} language={language} />;
}
