/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { OntarioHeader as _OntarioHeader } from '@ongov/ontario-design-system-component-library-react';
import type { ComponentProps } from 'react';
import { useMemo } from 'react';
import { useOntario } from '../../context/OntarioContext';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type OntarioHeaderProps = ComponentProps<typeof _OntarioHeader>;

type AnyObject = Record<string, unknown>;

function sanitizeApplicationHeaderInfo(value: unknown): unknown {
  if (value == null) return value;
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value) as AnyObject;
      if (parsed.href != null) {
        parsed.href = sanitizeHref(parsed.href as string);
      }
      return JSON.stringify(parsed);
    } catch {
      return value;
    }
  }
  if (typeof value === 'object' && !Array.isArray(value)) {
    const obj = { ...(value as AnyObject) };
    if (obj.href != null) {
      obj.href = sanitizeHref(obj.href as string);
    }
    return obj;
  }
  return value;
}

function sanitizeLanguageToggleOptions(value: unknown): unknown {
  if (value == null) return value;
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value) as AnyObject;
      if (parsed.englishLink != null) {
        parsed.englishLink = sanitizeHref(parsed.englishLink as string);
      }
      if (parsed.frenchLink != null) {
        parsed.frenchLink = sanitizeHref(parsed.frenchLink as string);
      }
      return JSON.stringify(parsed);
    } catch {
      return value;
    }
  }
  if (typeof value === 'object' && !Array.isArray(value)) {
    const obj = { ...(value as AnyObject) };
    if (obj.englishLink != null) {
      obj.englishLink = sanitizeHref(obj.englishLink as string);
    }
    if (obj.frenchLink != null) {
      obj.frenchLink = sanitizeHref(obj.frenchLink as string);
    }
    return obj;
  }
  return value;
}

function sanitizeMenuItemsArray(value: unknown): unknown {
  if (value == null) return value;
  if (typeof value === 'string') {
    try {
      const parsed = JSON.parse(value) as AnyObject[];
      const sanitized = parsed.map((item) => {
        if (item.href != null) {
          return { ...item, href: sanitizeHref(item.href as string) };
        }
        return item;
      });
      return JSON.stringify(sanitized);
    } catch {
      return value;
    }
  }
  if (Array.isArray(value)) {
    return (value as AnyObject[]).map((item) => {
      if (item.href != null) {
        return { ...item, href: sanitizeHref(item.href as string) };
      }
      return item;
    });
  }
  return value;
}

export function OntarioHeader(props: OntarioHeaderProps) {
  const { language: contextLanguage } = useOntario();

  const language = props.language ?? contextLanguage;

  const applicationHeaderInfo = useMemo(
    () => sanitizeApplicationHeaderInfo(props.applicationHeaderInfo),
    [props.applicationHeaderInfo]
  );
  const languageToggleOptions = useMemo(
    () => sanitizeLanguageToggleOptions(props.languageToggleOptions),
    [props.languageToggleOptions]
  );
  const menuItems = useMemo(
    () => sanitizeMenuItemsArray(props.menuItems),
    [props.menuItems]
  );
  const signInMenuItems = useMemo(
    () => sanitizeMenuItemsArray(props.signInMenuItems),
    [props.signInMenuItems]
  );

  return (
    <_OntarioHeader
      {...props}
      language={language}
      applicationHeaderInfo={applicationHeaderInfo as OntarioHeaderProps['applicationHeaderInfo']}
      languageToggleOptions={languageToggleOptions as OntarioHeaderProps['languageToggleOptions']}
      menuItems={menuItems as OntarioHeaderProps['menuItems']}
      signInMenuItems={signInMenuItems as OntarioHeaderProps['signInMenuItems']}
    />
  );
}
