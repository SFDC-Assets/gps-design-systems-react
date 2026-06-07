import { useEffect, useRef } from 'react';
import { useI18n } from '../../hooks/useI18n';

export interface ExternalLinkModalProps {
  open: boolean;
  href: string;
  onConfirm: () => void;
  onCancel: () => void;
  siteName?: string;
  className?: string;
}

export function ExternalLinkModal({
  open,
  href,
  onConfirm,
  onCancel,
  siteName,
  className,
}: ExternalLinkModalProps) {
  const { t } = useI18n();
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) cancelRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onCancel();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onCancel]);

  if (!open) return null;

  const heading = siteName
    ? t('externalLinkModal.headingWithSite', { siteName })
    : t('externalLinkModal.headingGeneric');
  const domain = (() => {
    try { return new URL(href).hostname; } catch { return href; }
  })();

  return (
    <div
      className={['usa-modal', 'usa-external-link-modal', className].filter(Boolean).join(' ')}
      role="dialog"
      aria-modal="true"
      aria-labelledby="external-modal-heading"
    >
      <div className="usa-modal__content">
        <button
          type="button"
          className="usa-button usa-button--unstyled usa-modal__close"
          aria-label={t('externalLinkModal.closeAriaLabel')}
          onClick={onCancel}
        >
          ×
        </button>
        <h2 id="external-modal-heading" className="usa-modal__heading">{heading}</h2>
        <p className="usa-modal__body">
          {t('externalLinkModal.body', { domain })}
        </p>
        <div className="usa-modal__footer">
          <button
            ref={cancelRef}
            type="button"
            className="usa-button usa-button--outline"
            onClick={onCancel}
          >
            {t('externalLinkModal.goBack')}
          </button>
          <button
            type="button"
            className="usa-button"
            aria-label={t('externalLinkModal.visitSiteAriaLabel', { domain })}
            onClick={() => { onConfirm(); window.open(href, '_blank', 'noopener,noreferrer'); }}
          >
            {t('externalLinkModal.visitSite')}
          </button>
        </div>
      </div>
    </div>
  );
}
