import { type ReactNode, useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { i18n, NAMESPACE } from '../i18n';

export interface GovI18nProviderProps {
  children: ReactNode;
  /** BCP-47 locale tag, e.g. "en", "fr", "es". Falls back to "en" if no resources loaded for this locale. */
  locale?: string;
  /** Additional translation resources to merge. Key is locale tag; value is a flat or nested object of keys. */
  resources?: Record<string, Record<string, string>>;
}

export function GovI18nProvider({ children, locale = 'en', resources }: GovI18nProviderProps) {
  useEffect(() => {
    if (resources) {
      Object.entries(resources).forEach(([lang, bundle]) => {
        i18n.addResourceBundle(lang, NAMESPACE, bundle, true, true);
      });
    }
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale);
    }
  }, [locale, resources]);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
