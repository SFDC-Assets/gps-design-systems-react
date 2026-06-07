import { sanitizeHref } from '../../utils/sanitizeHref';
import { Spinner } from '../Spinner/Spinner';

export type QueueStatus = 'available' | 'unavailable' | 'loading' | 'joined';

export interface FallbackChannel {
  label: string;
  href: string;
}

export interface VirtualQueueEntryProps {
  status: QueueStatus;
  onJoinQueue: () => void;
  queueUrl?: string;
  estimatedWait?: string;
  positionInQueue?: number;
  unavailableMessage?: string;
  fallbackChannels?: FallbackChannel[];
  className?: string;
}

export function VirtualQueueEntry({
  status,
  onJoinQueue,
  queueUrl,
  estimatedWait,
  positionInQueue,
  unavailableMessage,
  fallbackChannels,
  className,
}: VirtualQueueEntryProps) {
  const rootClasses = [
    'usa-virtual-queue',
    status === 'available' ? 'usa-virtual-queue--available' : null,
    status === 'unavailable' ? 'usa-virtual-queue--unavailable' : null,
    status === 'joined' ? 'usa-virtual-queue--joined' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={rootClasses}
      aria-live="polite"
      aria-busy={status === 'loading' ? true : undefined}
    >
      {status === 'loading' && (
        <Spinner label="Checking queue availability…" />
      )}

      {status === 'available' && (
        <>
          {estimatedWait && (
            <p className="usa-virtual-queue__wait">Estimated wait: {estimatedWait}</p>
          )}
          <button
            type="button"
            className="usa-button"
            onClick={() => {
              onJoinQueue();
              if (queueUrl) window.open(sanitizeHref(queueUrl), '_blank', 'noopener,noreferrer');
            }}
          >
            Get in line
          </button>
        </>
      )}

      {status === 'joined' && (
        <>
          {positionInQueue != null && (
            <p>You are number {positionInQueue} in line.</p>
          )}
          {estimatedWait && <p>{estimatedWait}</p>}
        </>
      )}

      {status === 'unavailable' && (
        <>
          <p className="usa-virtual-queue__unavailable">
            {unavailableMessage ?? 'The virtual queue is currently unavailable.'}
          </p>
          {fallbackChannels && fallbackChannels.length > 0 && (
            <ul className="usa-virtual-queue__fallback">
              {fallbackChannels.map((ch, i) => (
                <li key={i}>
                  <a href={sanitizeHref(ch.href)}>{ch.label}</a>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
