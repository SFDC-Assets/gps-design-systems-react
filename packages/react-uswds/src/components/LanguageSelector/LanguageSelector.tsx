/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { useRef, useState, useCallback, type KeyboardEvent, type FocusEvent } from 'react';
import { useUniqueId } from '../../hooks/useUniqueId';
import { sanitizeHref } from '../../utils/sanitizeHref';
import { useI18n } from '../../hooks/useI18n';

export interface LanguageOption {
  /** BCP 47 language tag, e.g. "es", "zh-TW" */
  lang: string;
  /** Display label in that language, e.g. "Español" */
  label: string;
  /**
   * URL to navigate to when this language is selected. When `onChange` is also
   * provided, the click calls `onChange` first and then follows the href
   * normally. Set `href="#"` and use `onChange` alone for SPA navigation.
   */
  href: string;
}

export interface LanguageSelectorProps {
  /** List of available languages including the current one. */
  languages: LanguageOption[];
  /** BCP 47 tag of the currently active language. */
  currentLang?: string;
  /** aria-label for the <nav> landmark. Defaults to "Language selector". */
  ariaLabel?: string;
  /**
   * Text direction of the surrounding layout. Set to "rtl" when the page
   * context is right-to-left (Arabic, Hebrew, Persian, etc.) so that arrow-key
   * navigation is spatially correct: ArrowLeft advances focus and ArrowRight
   * retreats, matching the user's directional expectation.
   */
  dir?: 'ltr' | 'rtl';
  /**
   * Called when the user selects a language. Receives the selected
   * `LanguageOption`. Useful for SPA navigation without full-page reload.
   * When provided alongside `href`, `onChange` fires first; prevent the
   * default anchor navigation by calling `e.preventDefault()` before this
   * handler is reached (or set `href="#"`).
   */
  onChange?: (language: LanguageOption) => void;
}

export function LanguageSelector({
  languages = [],
  currentLang = '',
  ariaLabel: ariaLabelProp,
  dir,
  onChange,
}: LanguageSelectorProps) {
  const { t } = useI18n();
  const ariaLabel = ariaLabelProp ?? t('languageSelector.ariaLabel');
  const navRef = useRef<HTMLElement>(null);
  const focusedIndexRef = useRef<number>(-1);
  const uid = useUniqueId('usgov-lang');
  const listId = `${uid}-list`;
  const [isOpen, setIsOpen] = useState(false);

  const currentLangLabel =
    languages.find(({ lang }) => lang === currentLang)?.label ?? '';

  // Track focused link index via onFocus instead of document.activeElement.
  // document.activeElement is a namespace-scoped proxy under LWS and may not
  // compare equal to the node it wraps when focus is in a different namespace.
  const handleLinkFocus = useCallback((_e: FocusEvent<HTMLAnchorElement>, idx: number) => {
    focusedIndexRef.current = idx;
  }, []);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const links = Array.from(
      navRef.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []
    );
    if (links.length === 0) return;
    const idx = focusedIndexRef.current;
    if (idx === -1) return;
    event.preventDefault();
    // In RTL layout the spatial direction of keys is inverted: ArrowLeft
    // moves toward the next item (visually leftward) and ArrowRight retreats.
    const isRtl = dir === 'rtl';
    const isForward =
      (event.key === 'ArrowRight' && !isRtl) ||
      (event.key === 'ArrowLeft' && isRtl);
    if (isForward) {
      links[(idx + 1) % links.length].focus();
    } else {
      links[(idx - 1 + links.length) % links.length].focus();
    }
  }

  return (
    <nav
      ref={navRef}
      className="usa-language__container"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
    >
      <ul className="usa-language__primary usa-accordion">
        <li className="usa-language__primary-item">
          <button
            className="usa-accordion__button usa-language__primary-link"
            aria-expanded={isOpen ? 'true' : 'false'}
            aria-controls={listId}
            onClick={() => setIsOpen((o) => !o)}
          >
            {currentLangLabel}
          </button>
          <ul id={listId} className="usa-language__submenu" hidden={!isOpen}>
            {languages.map((option) => {
              const { lang, label, href } = option;
              const linkIdx = languages.indexOf(option);
              return (
                <li key={lang} className="usa-language__submenu-item">
                  <a
                    href={sanitizeHref(href)}
                    lang={lang}
                    hrefLang={lang}
                    className={['usa-language__submenu-link', lang === currentLang ? 'usa-current' : ''].filter(Boolean).join(' ')}
                    aria-current={lang === currentLang ? 'page' : undefined}
                    onFocus={(e) => handleLinkFocus(e, linkIdx)}
                    onClick={onChange ? () => onChange(option) : undefined}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </li>
      </ul>
    </nav>
  );
}
