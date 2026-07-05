/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import type { HeadingLevel } from '../Alert/Alert';
import { sanitizeHref } from '../../utils/sanitizeHref';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface InPageNavItemInput {
  label: string;
  href: string;
  isSubheading?: boolean;
}

interface InPageNavItem extends InPageNavItemInput {
  key: number;
  computedClass: string;
}

export interface InPageNavProps {
  /** Text label shown as the nav heading and as the nav landmark label. */
  titleText?: string;
  /**
   * Heading level for the nav title. USWDS uses h4 by default; valid values
   * are h2–h4 (the USWDS JS respects this attribute).
   */
  titleHeadingLevel?: 'h2' | 'h3' | 'h4';
  /**
   * Pixel offset used by the USWDS JS to adjust scroll position. Passed via
   * data-scroll-offset so the USWDS initialiser can read it.
   */
  scrollOffset?: number;
  /**
   * IntersectionObserver root margin used by the USWDS JS to determine when a
   * section enters the viewport. Defaults to "0px 0px 0px 0px".
   */
  rootMargin?: string;
  /**
   * IntersectionObserver threshold used by the USWDS JS. Defaults to "1".
   */
  threshold?: number | string;
  /**
   * Nav items. Pass a pre-parsed array or a JSON string.
   *
   * SECURITY: href values flow directly into <a href>. Callers must only
   * supply fragment identifiers (#section-id) or known relative paths —
   * never values derived from URL parameters or user input.
   */
  items?: InPageNavItemInput[] | string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const VALID_TITLE_LEVELS = new Set(['h2', 'h3', 'h4']);

function parseItems(raw: InPageNavItemInput[] | string): InPageNavItem[] {
  try {
    const parsed: unknown =
      typeof raw === 'string' ? JSON.parse(raw || '[]') : raw;
    if (!Array.isArray(parsed)) return [];
    return (parsed as InPageNavItemInput[]).map((item, i) => ({
      ...item,
      key: i,
      computedClass: item.isSubheading
        ? 'usa-in-page-nav__item usa-in-page-nav__item--sub-item'
        : 'usa-in-page-nav__item',
    }));
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function InPageNav({
  titleText = 'On this page',
  titleHeadingLevel = 'h4',
  scrollOffset = 0,
  rootMargin = '0px 0px 0px 0px',
  threshold = 1,
  items = '[]',
}: InPageNavProps) {
  const resolvedLevel = VALID_TITLE_LEVELS.has(titleHeadingLevel)
    ? (titleHeadingLevel as HeadingLevel)
    : 'h4';

  const parsedItems = parseItems(items);
  const resolvedOffset = Number.isFinite(scrollOffset) ? scrollOffset : 0;

  const TitleTag = resolvedLevel as 'h2' | 'h3' | 'h4';

  return (
    <aside
      className="usa-in-page-nav"
      data-title-text={titleText}
      data-title-heading-level={resolvedLevel}
      data-scroll-offset={resolvedOffset}
      data-root-margin={rootMargin}
      data-threshold={String(threshold)}
    >
      <nav aria-label={titleText} className="usa-in-page-nav__nav">
        <TitleTag className="usa-in-page-nav__heading">{titleText}</TitleTag>
        <ul className="usa-in-page-nav__list">
          {parsedItems.map((item) => (
            <li key={item.key} className={item.computedClass}>
              <a className="usa-in-page-nav__link" href={sanitizeHref(item.href)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
