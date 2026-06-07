import { sanitizeHref } from '../../utils/sanitizeHref';
import { useI18n } from '../../hooks/useI18n';

export interface PrefillNoticeProps {
  sourceLabel: string;
  fieldsLabel?: string;
  updateHref?: string;
  updateLabel?: string;
  note?: string;
  className?: string;
}

export function PrefillNotice({
  sourceLabel,
  fieldsLabel,
  updateHref,
  updateLabel,
  note,
  className,
}: PrefillNoticeProps) {
  const { t } = useI18n();
  const isExternal = updateHref?.startsWith('https://') || updateHref?.startsWith('http://');
  const linkLabel = updateLabel ?? t('prefillNotice.updateLink', { source: sourceLabel });

  return (
    <div
      className={[
        'usa-alert',
        'usa-alert--info',
        'usa-alert--slim',
        'usa-prefill-notice',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="usa-alert__body">
        <svg className="usa-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
        </svg>
        <p className="usa-alert__text">
          {t('prefillNotice.body', { source: sourceLabel })}
          {fieldsLabel && t('prefillNotice.includesFields', { fields: fieldsLabel })}
          {'.'}
          {updateHref && (
            <>
              {' '}
              <a
                href={sanitizeHref(updateHref)}
                aria-label={isExternal ? `${linkLabel} ${t('prefillNotice.opensInNewTab')}` : undefined}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
              >
                {linkLabel}
                {isExternal && (
                  <span className="usa-sr-only"> {t('prefillNotice.opensInNewTab')}</span>
                )}
              </a>
            </>
          )}
        </p>
        {note && <p className="usa-prefill-notice__note">{note}</p>}
      </div>
    </div>
  );
}
