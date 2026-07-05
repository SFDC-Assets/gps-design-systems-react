/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * SECURITY: NavItem.href values flow from the `items` prop directly into
 * <a href>. Callers must only supply relative paths or known safe URLs —
 * never values derived from URL parameters or user input — to prevent
 * open-redirect attacks.
 */
import { useState, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';
import { useI18n } from '../../hooks/useI18n';

export interface NavSubItem {
  label: string;
  href: string;
  current?: boolean;
}

export interface NavItem {
  label: string;
  href?: string;
  current?: boolean;
  items?: NavSubItem[];
}

export interface NavProps {
  ariaLabel?: string;
  /** JSON string or array of NavItem objects. */
  items?: string | NavItem[];
  isOpen?: boolean;
  /** Slot for a search form rendered inside the nav. */
  search?: ReactNode;
  /** Callback fired when the mobile close button is clicked. */
  onClose?: () => void;
}

function parseItems(raw: string | NavItem[]): NavItem[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as NavItem[]) : [];
  } catch {
    return [];
  }
}

export function Nav({
  ariaLabel = 'Primary navigation',
  items: itemsProp = '[]',
  isOpen = false,
  search,
  onClose,
}: NavProps) {
  const { t } = useI18n();
  const [openSubmenuIndex, setOpenSubmenuIndex] = useState<number | null>(null);

  const parsedItems = parseItems(itemsProp);

  function handleSubmenuToggle(index: number) {
    setOpenSubmenuIndex((prev) => (prev === index ? null : index));
  }

  const navRef = useRef<HTMLElement>(null);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && openSubmenuIndex !== null) {
      event.preventDefault();
      setOpenSubmenuIndex(null);
      return;
    }

    if (event.key === 'Tab' && isOpen) {
      const nav = navRef.current;
      if (!nav) return;
      const focusable = Array.from(
        nav.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
        )
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = event.target as HTMLElement;
      if (event.shiftKey) {
        if (current === first) {
          event.preventDefault();
          last.focus();
        }
      } else {
        if (current === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }
  }

  const navClassName = ['usa-nav', isOpen ? 'is-visible' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <nav
      ref={navRef}
      id="usa-nav"
      aria-label={ariaLabel}
      className={navClassName}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        className="usa-nav__close"
        aria-label={t('nav.closeAriaLabel')}
        onClick={onClose}
      >
        ×
      </button>
      <ul className="usa-nav__primary usa-accordion">
        {parsedItems.map((item, i) => {
          const hasSubmenu = Array.isArray(item.items) && item.items.length > 0;
          const isSubmenuOpen = openSubmenuIndex === i;
          const submenuId = `nav-submenu-${i}`;

          return (
            <li key={item.label} className="usa-nav__primary-item">
              {hasSubmenu ? (
                <>
                  <button
                    type="button"
                    className="usa-accordion__button usa-nav__link"
                    aria-expanded={String(isSubmenuOpen) as 'true' | 'false'}
                    aria-controls={submenuId}
                    data-index={String(i)}
                    onClick={() => handleSubmenuToggle(i)}
                  >
                    <span>{item.label}</span>
                  </button>
                  <ul
                    id={submenuId}
                    className={[
                      'usa-nav__submenu',
                      // FRAC-4B fix: CSS class instead of the HTML `hidden`
                      // attribute. `hidden` removes the element from the AX
                      // tree — JAWS+Firefox cannot resolve the aria-controls
                      // pointer from the toggle button when the submenu is
                      // closed. The CSS class hides it visually while keeping
                      // it in the AX tree so aria-controls stays reachable.
                      isSubmenuOpen ? '' : 'usa-nav__submenu--hidden',
                    ].filter(Boolean).join(' ')}
                  >
                    {(item.items ?? []).map((sub) => (
                      <li
                        key={sub.href ?? sub.label}
                        className="usa-nav__submenu-item"
                      >
                        <a
                          href={sanitizeHref(sub.href)}
                          className="usa-nav__link"
                          aria-current={sub.current ? 'page' : undefined}
                        >
                          {sub.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <a
                  href={sanitizeHref(item.href)}
                  className="usa-nav__link"
                  aria-current={item.current ? 'page' : undefined}
                >
                  {item.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
      {search}
    </nav>
  );
}
