import { sanitizeHref } from '../../utils/sanitizeHref';

export interface LegalRegulationDisplayProps {
  regulationNumber?: string;
  title?: string;
  publishedDate?: string;
  effectiveDate?: string;
  status?: string;
  authority?: string;
  bulletinReference?: string;
  href?: string;
  className?: string;
}

export function LegalRegulationDisplay({
  regulationNumber,
  title,
  publishedDate,
  effectiveDate,
  status,
  authority,
  bulletinReference,
  href,
  className,
}: LegalRegulationDisplayProps) {
  const hasContent = regulationNumber || title || publishedDate || effectiveDate || authority || bulletinReference;

  if (!hasContent) {
    // eslint-disable-next-line no-console
    console.warn('[LegalRegulationDisplay] No props provided. Nothing to display.');
    return null;
  }

  const regEl = regulationNumber && href
    ? <a href={sanitizeHref(href)} className="usa-link">{regulationNumber}</a>
    : <span>{regulationNumber}</span>;

  return (
    <div className={['usa-legal-display', className].filter(Boolean).join(' ')}>
      {status && <span className="usa-tag">{status}</span>}
      <dl className="usa-summary-list usa-summary-list--compact">
        {regulationNumber && (
          <div className="usa-summary-list__row">
            <dt className="usa-summary-list__key">Regulation</dt>
            <dd className="usa-summary-list__value">{regEl}</dd>
          </div>
        )}
        {title && (
          <div className="usa-summary-list__row">
            <dt className="usa-summary-list__key">Title</dt>
            <dd className="usa-summary-list__value">{title}</dd>
          </div>
        )}
        {publishedDate && (
          <div className="usa-summary-list__row">
            <dt className="usa-summary-list__key">Published date</dt>
            <dd className="usa-summary-list__value">
              <time dateTime={publishedDate}>{publishedDate}</time>
            </dd>
          </div>
        )}
        {effectiveDate && (
          <div className="usa-summary-list__row">
            <dt className="usa-summary-list__key">Effective date</dt>
            <dd className="usa-summary-list__value">
              <time dateTime={effectiveDate}>{effectiveDate}</time>
            </dd>
          </div>
        )}
        {authority && (
          <div className="usa-summary-list__row">
            <dt className="usa-summary-list__key">Authority</dt>
            <dd className="usa-summary-list__value">{authority}</dd>
          </div>
        )}
        {bulletinReference && (
          <div className="usa-summary-list__row">
            <dt className="usa-summary-list__key">Federal Register</dt>
            <dd className="usa-summary-list__value">{bulletinReference}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
