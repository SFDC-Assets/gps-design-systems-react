import { useRef, useState } from 'react';
import { useI18n } from '../../hooks/useI18n';

let _counter = 0;
function useStableId() {
  const ref = useRef<string | null>(null);
  if (ref.current === null) {
    ref.current = `gov-banner-panel-${++_counter}`;
  }
  return ref.current;
}

export interface GovBannerProps {
  tld?: 'gov' | 'mil';
  agencyType?: 'federal' | 'state';
  agencyName?: string;
  defaultOpen?: boolean;
  className?: string;
}

export function GovBanner({
  tld = 'gov',
  agencyType = 'federal',
  agencyName,
  defaultOpen = false,
  className,
}: GovBannerProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useStableId();

  const headerText = agencyType === 'state' && agencyName
    ? t('govBanner.officialSiteCustom', { agency: agencyName })
    : tld === 'mil'
      ? t('govBanner.officialSiteMil')
      : t('govBanner.officialSite');

  return (
    <section
      className={['usa-banner', className].filter(Boolean).join(' ')}
      aria-label="Official website"
    >
      <div className="usa-banner__header">
        <p className="usa-banner__header-text">{headerText}</p>
        <button
          type="button"
          className="usa-banner__button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
        >
          {t('govBanner.howYouKnow')}
        </button>
      </div>
      <div
        id={panelId}
        className="usa-banner__content"
        {...(!open ? { hidden: true } : {})}
      >
        <div className="usa-banner__guidance">
          <p>
            <strong>{t('govBanner.dotGovHeading', { tld })}</strong>
            {' '}{t('govBanner.dotGovBody')}
          </p>
        </div>
        <div className="usa-banner__guidance">
          <p>
            <strong>{t('govBanner.httpsHeading')}</strong>
            {' '}{t('govBanner.httpsBody')}
          </p>
        </div>
      </div>
    </section>
  );
}
