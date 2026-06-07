export interface Participant {
  id: string;
  role: string;
  name: string;
  organization?: string;
}

export interface ParticipantDisplayProps {
  participants: Participant[];
  layout?: 'table' | 'list';
  heading?: string;
  showActions?: boolean;
  onEdit?: (participant: Participant) => void;
  onRemove?: (participant: Participant) => void;
  className?: string;
}

export function ParticipantDisplay({
  participants,
  layout = 'table',
  heading,
  showActions,
  onEdit,
  onRemove,
  className,
}: ParticipantDisplayProps) {
  const hasOrg = participants.some((p) => p.organization);

  if (!participants.length) {
    return (
      <div className={['usa-participant-display', className].filter(Boolean).join(' ')}>
        {heading && <h2>{heading}</h2>}
        <p>No participants added yet.</p>
      </div>
    );
  }

  return (
    <div className={['usa-participant-display', className].filter(Boolean).join(' ')}>
      {layout === 'table' ? (
        <table className="usa-table usa-table--borderless" aria-label={heading}>
          {heading && <caption>{heading}</caption>}
          <thead>
            <tr>
              <th scope="col">Role</th>
              <th scope="col">Name</th>
              {hasOrg && <th scope="col">Organization</th>}
              {showActions && <th scope="col">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {participants.map((p) => (
              <tr key={p.id}>
                <td>{p.role}</td>
                <td>{p.name}</td>
                {hasOrg && <td>{p.organization ?? '—'}</td>}
                {showActions && (
                  <td>
                    <button
                      type="button"
                      className="usa-button usa-button--unstyled"
                      aria-label={`Edit ${p.name}`}
                      onClick={() => onEdit?.(p)}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="usa-button usa-button--unstyled"
                      aria-label={`Remove ${p.name}`}
                      onClick={() => onRemove?.(p)}
                    >
                      Remove
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <ul className="usa-participant-display__list">
          {participants.map((p) => (
            <li key={p.id} className="usa-participant-display__item">
              <p><strong>{p.role}:</strong> {p.name}</p>
              {p.organization && <p>{p.organization}</p>}
              {showActions && (
                <>
                  <button
                    type="button"
                    className="usa-button usa-button--unstyled"
                    aria-label={`Edit ${p.name}`}
                    onClick={() => onEdit?.(p)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="usa-button usa-button--unstyled"
                    aria-label={`Remove ${p.name}`}
                    onClick={() => onRemove?.(p)}
                  >
                    Remove
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
