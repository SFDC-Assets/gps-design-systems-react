import i18next, { type i18n as I18nInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';

export const NAMESPACE = 'gov-components';

const instance: I18nInstance = i18next.createInstance();

instance
  .use(initReactI18next)
  .init({
    lng: 'en',
    fallbackLng: 'en',
    ns: [NAMESPACE],
    defaultNS: NAMESPACE,
    resources: {
      en: { [NAMESPACE]: en },
    },
    interpolation: { escapeValue: false },
  });

export { instance as i18n };
