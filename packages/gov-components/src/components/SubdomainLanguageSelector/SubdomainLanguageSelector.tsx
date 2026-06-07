import { useId, useRef, useState } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';
import { useI18n } from '../../hooks/useI18n';

export interface LanguageOption {
  code: string;
  label: string;
  nativeLabel?: string;
  localLabel?: string;
  href: string;
}

export interface SubdomainLanguageSelectorProps {
  languages: LanguageOption[];
  currentLang: string;
  triggerLabel?: string;
  disclaimerHref?: string;
  className?: string;
}

export function SubdomainLanguageSelector({
  languages,
  currentLang,
  triggerLabel: triggerLabelProp,
  disclaimerHref,
  className,
}: SubdomainLanguageSelectorProps) {
  const { t } = useI18n();
  const triggerLabel = triggerLabelProp ?? t('subdomainLanguageSelector.triggerLabel');
  const [open, setOpen] = useState(false);
  const listId = useId().replace(/:/g, '-');
  const triggerRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  // Close on click outside (LWS-001: window not document)
  function handlePointerDown(e: MouseEvent) {
    if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
      setOpen(false);
      triggerRef.current?.focus();
    }
  }

  function handleRootKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      setOpen(false);
      triggerRef.current?.focus();
    }
  }

  // Register/unregister click-outside listener imperatively to avoid
  // the missing-dependency useEffect pattern (LWS-001).
  function handleTriggerClick() {
    const next = !open;
    setOpen(next);
    if (next) {
      window.addEventListener('mousedown', handlePointerDown);
    } else {
      window.removeEventListener('mousedown', handlePointerDown);
    }
  }

  return (
    <div
      ref={rootRef}
      className={['usa-language-selector', className].filter(Boolean).join(' ')}
      onKeyDown={handleRootKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        className="usa-language-selector__trigger"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={listId}
        onClick={handleTriggerClick}
      >
        <svg aria-hidden="true" focusable="false" className="usa-icon" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        </svg>
        {triggerLabel}
      </button>

      <ul
        id={listId}
        className="usa-language-selector__list"
        hidden={!open}
      >
        {languages.map((lang) => {
          const isSelected = lang.code === currentLang;
          const displayLabel = lang.nativeLabel ?? lang.localLabel ?? lang.label;

          return (
            <li key={lang.code} className="usa-language-selector__item">
              <a
                href={sanitizeHref(lang.href)}
                lang={lang.code}
                className="usa-language-selector__option"
                aria-current={isSelected ? 'true' : undefined}
              >
                {isSelected && <span aria-hidden="true">✓ </span>}
                {displayLabel}
              </a>
            </li>
          );
        })}
        {disclaimerHref && (
          <li className="usa-language-selector__disclaimer">
            <a href={sanitizeHref(disclaimerHref)} aria-label="Translation disclaimer">
              Translation disclaimer
            </a>
          </li>
        )}
      </ul>
    </div>
  );
}
