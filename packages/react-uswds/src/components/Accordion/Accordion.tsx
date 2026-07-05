/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { useState, useRef, type KeyboardEvent } from 'react';
import type { HeadingLevel } from '../Alert/Alert';
import { safeHtml } from '../../utils/safeHtml';

export interface AccordionItem {
  id: string;
  title: string;
  /** HTML string for the panel body. Sanitized via DOMPurify before rendering. */
  content: string;
  expanded?: boolean;
}

export interface AccordionProps {
  /** JSON string or array of AccordionItem objects. */
  items?: string | AccordionItem[];
  multiselect?: boolean;
  bordered?: boolean;
  headingLevel?: HeadingLevel;
  onUswdstoggle?: (detail: { id: string; open: boolean }) => void;
}

const VALID_HEADINGS = new Set<HeadingLevel>(['h2', 'h3', 'h4', 'h5', 'h6']);

function parseItems(raw: string | AccordionItem[]): AccordionItem[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AccordionItem[]) : [];
  } catch {
    return [];
  }
}

function buildInitialExpanded(items: AccordionItem[]): Record<string, boolean> {
  const map: Record<string, boolean> = {};
  items.forEach((item) => {
    if (item.expanded) map[item.id] = true;
  });
  return map;
}

export function Accordion({
  items: itemsProp = '[]',
  multiselect = false,
  bordered = false,
  headingLevel = 'h4',
  onUswdstoggle,
}: AccordionProps) {
  const resolvedLevel: HeadingLevel = VALID_HEADINGS.has(headingLevel)
    ? headingLevel
    : 'h4';

  const parsedItems = parseItems(itemsProp);
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>(() =>
    buildInitialExpanded(parsedItems)
  );

  const containerRef = useRef<HTMLDivElement>(null);

  function handleToggle(id: string) {
    const isCurrentlyExpanded = Boolean(expandedMap[id]);
    const next = multiselect ? { ...expandedMap } : {};
    if (isCurrentlyExpanded) {
      delete next[id];
    } else {
      next[id] = true;
    }
    setExpandedMap(next);
    onUswdstoggle?.({ id, open: !isCurrentlyExpanded });
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const buttons = Array.from(
      containerRef.current?.querySelectorAll<HTMLButtonElement>(
        '.usa-accordion__button'
      ) ?? []
    );
    const index = buttons.indexOf(event.currentTarget);
    if (index === -1) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        buttons[(index + 1) % buttons.length].focus();
        break;
      case 'ArrowUp':
        event.preventDefault();
        buttons[(index - 1 + buttons.length) % buttons.length].focus();
        break;
      case 'Home':
        event.preventDefault();
        buttons[0].focus();
        break;
      case 'End':
        event.preventDefault();
        buttons[buttons.length - 1].focus();
        break;
      default:
        break;
    }
  }

  const className = ['usa-accordion', bordered ? 'usa-accordion--bordered' : '']
    .filter(Boolean)
    .join(' ');

  const HeadingTag = resolvedLevel;

  return (
    <div className={className} ref={containerRef}>
      {parsedItems.map((item) => {
        const isExpanded = Boolean(expandedMap[item.id]);
        return (
          <React.Fragment key={item.id}>
            <HeadingTag className="usa-accordion__heading">
              <button
                type="button"
                className="usa-accordion__button"
                aria-expanded={String(isExpanded) as 'true' | 'false'}
                aria-controls={item.id}
                data-id={item.id}
                onClick={() => handleToggle(item.id)}
                onKeyDown={handleKeyDown}
              >
                {item.title}
              </button>
            </HeadingTag>
            <div
              id={item.id}
              className="usa-accordion__content usa-prose"
              hidden={!isExpanded}
              dangerouslySetInnerHTML={safeHtml(item.content)}
            />
          </React.Fragment>
        );
      })}
    </div>
  );
}
