/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { useState } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface SidenavItemInput {
  label: string;
  href?: string;
  current?: boolean;
  subnav?: SidenavItemInput[];
}

interface SidenavTreeItem {
  key: string;
  label: string;
  href: string;
  isCurrent: boolean;
  children: SidenavTreeItem[];
}

export interface SidenavProps {
  /** Accessible label for the <nav> landmark. */
  ariaLabel?: string;
  /**
   * Navigation items. Pass either a pre-parsed array or a JSON string that
   * deserialises to SidenavItemInput[].
   *
   * SECURITY: href values flow directly into <a href>. Callers must only
   * supply fragment identifiers (#section-id) or known relative paths —
   * never values derived from URL parameters or user input.
   */
  items?: SidenavItemInput[] | string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function buildTree(
  items: SidenavItemInput[],
  parentKey = ''
): SidenavTreeItem[] {
  return items.map((item, i) => {
    const key = `${parentKey}${i}`;
    const children =
      item.subnav && item.subnav.length > 0
        ? buildTree(item.subnav, `${key}-`)
        : [];
    return {
      key,
      label: item.label,
      href: item.href || '#',
      isCurrent: !!item.current,
      children,
    };
  });
}

function parseItems(raw: SidenavItemInput[] | string): SidenavTreeItem[] {
  try {
    const parsed: unknown =
      typeof raw === 'string' ? JSON.parse(raw || '[]') : raw;
    return Array.isArray(parsed) ? buildTree(parsed as SidenavItemInput[]) : [];
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function SidenavLink({
  item,
  activeHref,
  onSelect,
}: {
  item: SidenavTreeItem;
  activeHref: string;
  onSelect: (href: string) => void;
}) {
  const isCurrent = item.href === activeHref;
  return (
    <a
      href={sanitizeHref(item.href)}
      className={isCurrent ? 'usa-current' : undefined}
      aria-current={isCurrent ? 'page' : undefined}
      onClick={() => onSelect(item.href)}
    >
      {item.label}
    </a>
  );
}

function SidenavSublist({
  items,
  activeHref,
  onSelect,
}: {
  items: SidenavTreeItem[];
  activeHref: string;
  onSelect: (href: string) => void;
}) {
  return (
    <ul className="usa-sidenav__sublist">
      {items.map((child) => (
        <li key={child.key} className="usa-sidenav__item">
          <SidenavLink item={child} activeHref={activeHref} onSelect={onSelect} />
          {child.children.length > 0 && (
            <ul className="usa-sidenav__sublist">
              {child.children.map((grandchild) => (
                <li key={grandchild.key} className="usa-sidenav__item">
                  <SidenavLink item={grandchild} activeHref={activeHref} onSelect={onSelect} />
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function findInitialHref(items: SidenavTreeItem[]): string {
  for (const item of items) {
    if (item.isCurrent) return item.href;
    for (const child of item.children) {
      if (child.isCurrent) return child.href;
      for (const grandchild of child.children) {
        if (grandchild.isCurrent) return grandchild.href;
      }
    }
  }
  return items[0]?.href ?? '';
}

export function Sidenav({
  ariaLabel = 'Secondary navigation',
  items = '[]',
}: SidenavProps) {
  const tree = parseItems(items);
  const [activeHref, setActiveHref] = useState(() => findInitialHref(tree));

  return (
    <nav aria-label={ariaLabel}>
      <ul className="usa-sidenav">
        {tree.map((item) => (
          <li key={item.key} className="usa-sidenav__item">
            <SidenavLink item={item} activeHref={activeHref} onSelect={setActiveHref} />
            {item.children.length > 0 && (
              <SidenavSublist items={item.children} activeHref={activeHref} onSelect={setActiveHref} />
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
