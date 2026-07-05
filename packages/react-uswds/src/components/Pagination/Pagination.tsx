/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import React from 'react';
import { useAssets } from '../../hooks/useAssets';
import { useI18n } from '../../hooks/useI18n';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const MAX_VISIBLE = 7;
const EDGE_PAGES = 1;

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface PageItem {
  type: 'page' | 'overflow';
  isPage: boolean;
  isOverflow: boolean;
  key: string;
  page?: number;
  isCurrent?: boolean;
  ariaCurrent?: 'page' | undefined;
  label?: string;
}

export interface PaginationProps extends React.HTMLAttributes<HTMLElement> {
  /** Accessible label for the <nav> landmark. */
  ariaLabel?: string;
  /** Prefix text for individual page aria-labels (e.g. "Page 3"). */
  pageLabel?: string;
  /** Label for the previous-page link. */
  previousLabel?: string;
  /** Label for the next-page link. */
  nextLabel?: string;
  /** Currently active page (1-based). */
  currentPage?: number;
  /** Total number of pages. Ignored when unbounded=true. */
  totalPages?: number;
  /**
   * When true, hides numbered page buttons and always shows the Next arrow,
   * regardless of totalPages. Useful for cursor-based APIs.
   */
  unbounded?: boolean;
  /**
   * Called when the user requests a page change. Receives the requested
   * page number (1-based).
   */
  onPageChange?: (page: number) => void;
  /**
   * Optional function to generate real `href` values for page links. Receives
   * the 1-based page number; return a URL string. When provided, links carry
   * real hrefs for progressive enhancement and SSR — `onPageChange` still fires
   * on click (the click handler calls `e.preventDefault()` first, then
   * `onPageChange`). When omitted, links use `href="#"`.
   */
  createPageUrl?: (page: number) => string;
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function buildPageItems(
  current: number,
  total: number,
  unbounded: boolean
): PageItem[] {
  if (unbounded) return [];

  const addPage = (n: number): PageItem => {
    const isCurrent = n === current;
    return {
      type: 'page',
      isPage: true,
      isOverflow: false,
      page: n,
      key: `p${n}`,
      isCurrent,
      ariaCurrent: isCurrent ? 'page' : undefined,
      label: String(n),
    };
  };

  const addOverflow = (key: string): PageItem => ({
    type: 'overflow',
    isPage: false,
    isOverflow: true,
    key,
  });

  if (total <= MAX_VISIBLE) {
    return Array.from({ length: total }, (_, i) => addPage(i + 1));
  }

  const pages: PageItem[] = [];

  for (let i = 1; i <= EDGE_PAGES; i++) pages.push(addPage(i));

  const windowStart = Math.max(EDGE_PAGES + 1, current - 2);
  const windowEnd = Math.min(total - EDGE_PAGES, current + 2);

  if (windowStart > EDGE_PAGES + 1) pages.push(addOverflow('of1'));
  for (let i = windowStart; i <= windowEnd; i++) pages.push(addPage(i));
  if (windowEnd < total - EDGE_PAGES) pages.push(addOverflow('of2'));

  for (let i = total - EDGE_PAGES + 1; i <= total; i++) pages.push(addPage(i));

  return pages;
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function Pagination({
  ariaLabel = 'Pagination',
  pageLabel = 'Page',
  previousLabel = 'Previous',
  nextLabel = 'Next',
  currentPage = 1,
  totalPages = 1,
  unbounded = false,
  onPageChange,
  createPageUrl,
  className: classNameProp,
  ...rest
}: PaginationProps) {
  const { t } = useI18n();
  const { spriteUrl } = useAssets();

  const current = Math.max(1, Number.isFinite(currentPage) ? currentPage : 1);
  const total = Math.max(1, Number.isFinite(totalPages) ? totalPages : 1);

  const showPrevious = current > 1;
  const showNext = unbounded || current < total;
  const previousPage = current - 1;
  const nextPage = current + 1;

  const pageItems = buildPageItems(current, total, unbounded);

  const prevIconHref = `${spriteUrl}#navigate_before`;
  const nextIconHref = `${spriteUrl}#navigate_next`;

  function handlePreviousClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    onPageChange?.(current - 1);
  }

  function handleNextClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    onPageChange?.(current + 1);
  }

  function handlePageClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    page: number
  ) {
    e.preventDefault();
    if (page > 0) onPageChange?.(page);
  }

  const className = ['usa-pagination', classNameProp].filter(Boolean).join(' ');

  return (
    <nav aria-label={ariaLabel} className={className} {...rest}>
      <ul className="usa-pagination__list">
        {showPrevious && (
          <li className="usa-pagination__item usa-pagination__arrow">
            <a
              href={createPageUrl ? createPageUrl(previousPage) : '#'}
              className="usa-pagination__link usa-pagination__previous-page"
              aria-label={previousLabel}
              data-page={previousPage}
              onClick={handlePreviousClick}
            >
              <svg
                className="usa-icon"
                aria-hidden="true"
                focusable={false}
              >
                <use href={prevIconHref} />
              </svg>
              <span className="usa-pagination__link-text">{previousLabel}</span>
            </a>
          </li>
        )}

        {pageItems.map((item) =>
          item.isPage ? (
            <li
              key={item.key}
              className="usa-pagination__item usa-pagination__page-no"
            >
              <a
                href={createPageUrl ? createPageUrl(item.page!) : '#'}
                className="usa-pagination__button"
                aria-label={`${pageLabel} ${item.label}`}
                aria-current={item.ariaCurrent}
                data-page={item.page}
                onClick={(e) => handlePageClick(e, item.page!)}
              >
                {item.label}
              </a>
            </li>
          ) : (
            <li
              key={item.key}
              className="usa-pagination__item usa-pagination__overflow"
              aria-label={t('pagination.ellipsisAriaLabel')}
            >
              <span>…</span>
            </li>
          )
        )}

        {showNext && (
          <li className="usa-pagination__item usa-pagination__arrow">
            <a
              href={createPageUrl ? createPageUrl(nextPage) : '#'}
              className="usa-pagination__link usa-pagination__next-page"
              aria-label={nextLabel}
              data-page={nextPage}
              onClick={handleNextClick}
            >
              <span className="usa-pagination__link-text">{nextLabel}</span>
              <svg
                className="usa-icon"
                aria-hidden="true"
                focusable={false}
              >
                <use href={nextIconHref} />
              </svg>
            </a>
          </li>
        )}
      </ul>
    </nav>
  );
}
