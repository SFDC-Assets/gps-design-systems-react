import { useEffect, useRef, useState } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';
import { useI18n } from '../../hooks/useI18n';

export interface CookieCategory {
  id: string;
  label: string;
  description?: string;
  required?: boolean;
  defaultEnabled?: boolean;
}

export interface CookieBannerProps {
  privacyPolicyHref: string;
  storageKey?: string;
  categories?: CookieCategory[];
  heading?: string;
  defaultOpen?: boolean;
  onAcceptAll?: (prefs: Record<string, boolean>) => void;
  onRejectAll?: (prefs: Record<string, boolean>) => void;
  onSavePreferences?: (prefs: Record<string, boolean>) => void;
  className?: string;
}

function loadConsent(storageKey: string): Record<string, boolean> | null {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) return JSON.parse(stored);
  } catch { /* LWS */ }
  return null;
}

function saveConsent(storageKey: string, prefs: object) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(prefs));
  } catch { /* LWS */ }
}

export function CookieBanner({
  privacyPolicyHref,
  storageKey = 'cookie-consent',
  categories = [],
  heading,
  defaultOpen = true,
  onAcceptAll,
  onRejectAll,
  onSavePreferences,
  className,
}: CookieBannerProps) {
  const { t } = useI18n();
  const resolvedHeading = heading ?? t('cookieBanner.heading');
  const [visible, setVisible] = useState(() => {
    if (!defaultOpen) return false;
    return loadConsent(storageKey) === null;
  });
  const [manageView, setManageView] = useState(false);
  const [prefs, setPrefs] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    categories.forEach((c) => { init[c.id] = c.defaultEnabled ?? c.required ?? false; });
    return init;
  });
  const acceptBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (visible && !manageView) {
      acceptBtnRef.current?.focus();
    }
  }, [visible, manageView]);

  if (!visible) return null;

  function handleAcceptAll() {
    const all: Record<string, boolean> = { accepted: true };
    categories.forEach((c) => { all[c.id] = true; });
    saveConsent(storageKey, all);
    onAcceptAll?.(all);
    setVisible(false);
  }

  function handleRejectAll() {
    const none: Record<string, boolean> = { rejected: true };
    categories.forEach((c) => { none[c.id] = c.required ?? false; });
    saveConsent(storageKey, none);
    onRejectAll?.(none);
    setVisible(false);
  }

  function handleSavePreferences() {
    saveConsent(storageKey, prefs);
    onSavePreferences?.(prefs);
    setVisible(false);
  }

  return (
    <div
      className={['usa-cookie-banner', className].filter(Boolean).join(' ')}
      role="dialog"
      aria-modal="false"
      aria-label={resolvedHeading}
    >
      {!manageView ? (
        <div className="usa-cookie-banner__default">
          <h2 className="usa-cookie-banner__heading">{resolvedHeading}</h2>
          <p>
            {t('cookieBanner.body')}{' '}
            <a href={sanitizeHref(privacyPolicyHref)}>{t('cookieBanner.privacyPolicy')}</a>
          </p>
          <div className="usa-cookie-banner__actions">
            <button
              ref={acceptBtnRef}
              type="button"
              className="usa-button"
              onClick={handleAcceptAll}
            >
              {t('cookieBanner.acceptAll')}
            </button>
            <button
              type="button"
              className="usa-button usa-button--outline"
              onClick={handleRejectAll}
            >
              {t('cookieBanner.rejectAll')}
            </button>
            {categories.length > 0 && (
              <button
                type="button"
                className="usa-button usa-button--unstyled"
                onClick={() => setManageView(true)}
              >
                {t('cookieBanner.manageCookies')}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="usa-cookie-banner__manage">
          <h2 className="usa-cookie-banner__heading">{t('cookieBanner.manageHeading')}</h2>
          {categories.map((cat) => (
            <div key={cat.id} className="usa-checkbox">
              <input
                id={`cookie-${cat.id}`}
                className="usa-checkbox__input"
                type="checkbox"
                checked={prefs[cat.id] ?? false}
                disabled={cat.required}
                aria-describedby={cat.description ? `cookie-desc-${cat.id}` : undefined}
                onChange={(e) => setPrefs({ ...prefs, [cat.id]: e.target.checked })}
              />
              <label className="usa-checkbox__label" htmlFor={`cookie-${cat.id}`}>
                {cat.label}
              </label>
              {cat.required && <span className="usa-hint">{t('cookieBanner.required')}</span>}
              {cat.description && (
                <p id={`cookie-desc-${cat.id}`} className="usa-hint">{cat.description}</p>
              )}
            </div>
          ))}
          <div className="usa-cookie-banner__actions">
            <button type="button" className="usa-button" onClick={handleSavePreferences}>
              {t('cookieBanner.saveSettings')}
            </button>
            <button
              type="button"
              className="usa-button usa-button--outline"
              onClick={() => setManageView(false)}
            >
              {t('cookieBanner.back')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
