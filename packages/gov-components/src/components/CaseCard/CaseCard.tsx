import { sanitizeHref } from '../../utils/sanitizeHref';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import type { StatusValue } from '../StatusBadge/StatusBadge';

export interface CaseCardParty {
  role: string;
  name: string;
}

export interface CaseCardAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface CaseCardProps {
  caseNumber: string;
  caseType?: string;
  status?: StatusValue;
  submittedDate?: string;
  lastUpdatedDate?: string;
  href?: string;
  parties?: CaseCardParty[];
  actions?: CaseCardAction[];
  className?: string;
}

export function CaseCard({
  caseNumber,
  caseType,
  status,
  submittedDate,
  lastUpdatedDate,
  href,
  parties,
  actions,
  className,
}: CaseCardProps) {
  const cappedActions = actions?.slice(0, 2);
  if (actions && actions.length > 2) {
    // eslint-disable-next-line no-console
    console.warn('[CaseCard] Maximum 2 actions allowed. Extra actions will be omitted.');
  }

  return (
    <article className={['usa-card', 'usa-card--case', className].filter(Boolean).join(' ')}>
      <div className="usa-card__header">
        <h2 className="usa-card__heading">
          {href ? (
            <a href={sanitizeHref(href)}>{caseNumber}</a>
          ) : caseNumber}
        </h2>
        {status && <StatusBadge status={status} />}
      </div>
      <div className="usa-card__body usa-case-card__meta">
        {caseType && <p className="usa-case-card__type">{caseType}</p>}
        {submittedDate && (
          <p>Submitted: <time dateTime={submittedDate}>{submittedDate}</time></p>
        )}
        {lastUpdatedDate && (
          <p>Last updated: <time dateTime={lastUpdatedDate}>{lastUpdatedDate}</time></p>
        )}
        {parties && parties.length > 0 && (
          <dl className="usa-case-card__parties">
            {parties.map((party, i) => (
              <div key={i} className="usa-case-card__party">
                <dt>{party.role}</dt>
                <dd>{party.name}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {cappedActions && cappedActions.length > 0 && (
        <div className="usa-card__footer">
          {cappedActions.map((action, i) =>
            action.href ? (
              <a key={i} href={sanitizeHref(action.href)} className="usa-button">
                {action.label}
              </a>
            ) : (
              <button key={i} type="button" className="usa-button" onClick={action.onClick}>
                {action.label}
              </button>
            )
          )}
        </div>
      )}
    </article>
  );
}
