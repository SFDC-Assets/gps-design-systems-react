import type { ReactNode } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import type { StatusValue } from '../StatusBadge/StatusBadge';

export interface ServiceDetailPair {
  label: string;
  value: string;
}

export interface ServiceAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface ServiceListItemProps {
  title: string;
  titleHref?: string;
  status?: StatusValue;
  details?: ServiceDetailPair[];
  criticalMessage?: string;
  icon?: ReactNode;
  primaryAction?: ServiceAction;
  secondaryAction?: ServiceAction;
  /** @deprecated use primaryAction/secondaryAction instead */
  actions?: ServiceAction[];
  className?: string;
}

export function ServiceListItem({
  title,
  titleHref,
  status,
  details,
  criticalMessage,
  icon,
  primaryAction,
  secondaryAction,
  actions,
  className,
}: ServiceListItemProps) {
  const cappedDetails = details?.slice(0, 5);
  if (details && details.length > 5) {
    // eslint-disable-next-line no-console
    console.warn('[ServiceListItem] Maximum 5 detail pairs allowed.');
  }

  // Merge legacy actions[] with primaryAction/secondaryAction
  const allActions: ServiceAction[] = [];
  if (primaryAction) allActions.push(primaryAction);
  if (secondaryAction) allActions.push(secondaryAction);
  if (actions) allActions.push(...actions.slice(0, 2 - allActions.length));

  function renderAction(action: ServiceAction, key: number | string) {
    return action.href ? (
      <a key={key} href={sanitizeHref(action.href)} className="usa-button">
        {action.label}
      </a>
    ) : (
      <button key={key} type="button" className="usa-button" onClick={action.onClick}>
        {action.label}
      </button>
    );
  }

  return (
    <li className={['usa-service-list__item', className].filter(Boolean).join(' ')}>
      <div className="usa-card__container">
        <div className="usa-service-list__header">
          {icon && (
            <span aria-hidden="true" className="usa-service-list__icon">
              {icon}
            </span>
          )}
          <h3 className="usa-service-list__title">
            {titleHref ? (
              <a href={sanitizeHref(titleHref)}>
                {title}
                <span aria-hidden="true" className="usa-service-list__chevron">›</span>
              </a>
            ) : title}
          </h3>
          {status && <StatusBadge status={status} />}
        </div>

        {cappedDetails && cappedDetails.length > 0 && (
          <dl className="usa-service-list__details">
            {cappedDetails.map((pair, i) => (
              <div key={i} className="usa-service-list__detail">
                <dt>{pair.label}</dt>
                <dd>{pair.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {criticalMessage && (
          <div className="usa-alert usa-alert--error" role="alert">
            <div className="usa-alert__body">
              <p className="usa-alert__text">{criticalMessage}</p>
            </div>
          </div>
        )}

        {allActions.length > 0 && (
          <div className="usa-card__footer usa-service-list__actions">
            {allActions.map((action, i) => renderAction(action, i))}
          </div>
        )}
      </div>
    </li>
  );
}
