import { useTranslation } from 'react-i18next';
import { i18n, NAMESPACE } from '../i18n';

export function useI18n() {
  return useTranslation(NAMESPACE, { i18n });
}
