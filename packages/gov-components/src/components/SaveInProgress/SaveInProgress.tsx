export type SaveStatus = 'saving' | 'saved' | 'error';

export interface SaveInProgressNoticeProps {
  status: SaveStatus;
  lastSavedAt?: string | Date;
  referenceId?: string;
  expiresAt?: string | Date;
  onFinishLater?: () => void;
  className?: string;
}

function formatDate(value: string | Date | undefined): { display: string; iso: string } {
  if (!value) return { display: '', iso: '' };
  const d = typeof value === 'string'
    ? (/^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(value.replace(/-/g, '/')) : new Date(value))
    : value;
  if (isNaN(d.getTime())) return { display: '', iso: '' };
  const display = d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
  return { display, iso: d.toISOString() };
}

export function SaveInProgressNotice({
  status,
  lastSavedAt,
  referenceId,
  expiresAt,
  onFinishLater,
  className,
}: SaveInProgressNoticeProps) {
  const isError = status === 'error';
  const savedTime = formatDate(lastSavedAt);
  const expiresTime = formatDate(expiresAt);

  const statusClass = status === 'saved'
    ? 'usa-save-notice--saved'
    : status === 'error'
      ? 'usa-save-notice--error'
      : 'usa-save-notice--saving';

  return (
    <div
      className={['usa-save-notice', statusClass, className].filter(Boolean).join(' ')}
      aria-live={isError ? 'assertive' : 'polite'}
      aria-atomic="true"
    >
      <svg className="usa-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
      </svg>
      <div className="usa-save-notice__body">
        {status === 'saving' && <p>Saving your progress…</p>}
        {status === 'saved' && (
          <p>
            Progress saved
            {savedTime.display && (
              <> at <time dateTime={savedTime.iso}>{savedTime.display}</time></>
            )}
            {referenceId && <> (Reference: {referenceId})</>}
            {expiresTime.display && (
              <>, expires <time dateTime={expiresTime.iso}>{expiresTime.display}</time></>
            )}
          </p>
        )}
        {status === 'error' && (
          <p>We couldn&apos;t save your progress. Please try again.</p>
        )}
        {onFinishLater && (
          <button
            type="button"
            className="usa-button usa-button--unstyled"
            onClick={onFinishLater}
          >
            Finish this later
          </button>
        )}
      </div>
    </div>
  );
}
