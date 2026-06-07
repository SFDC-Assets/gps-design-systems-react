export interface PhoneNumberProps {
  number: string;
  type?: 'phone' | 'tty' | 'sms';
  extension?: string;
  hours?: string;
  label?: string;
  clickable?: boolean;
  className?: string;
}

function digitsOnly(n: string): string {
  return n.replace(/\D/g, '');
}

import { sanitizeHref } from '../../utils/sanitizeHref';

export function PhoneNumber({
  number,
  type = 'phone',
  extension,
  hours,
  label,
  clickable = true,
  className,
}: PhoneNumberProps) {
  if (!number) {
    // eslint-disable-next-line no-console
    console.warn('[PhoneNumber] number prop is empty.');
    return null;
  }

  const classes = [
    'usa-phone',
    type === 'tty' ? 'usa-phone--tty' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const displayText = label ?? number;
  const ariaLabel = type === 'tty' ? `TTY: ${displayText}` : undefined;

  const href = sanitizeHref(
    type === 'sms' ? `sms:${number}` : `tel:${digitsOnly(number)}`
  );

  const linkEl = clickable ? (
    <a href={href} className="usa-phone__link" aria-label={ariaLabel}>
      {displayText}
      {extension && <span className="usa-phone__extension"> ext. {extension}</span>}
    </a>
  ) : (
    <span className="usa-phone__text">
      {displayText}
      {extension && <span className="usa-phone__extension"> ext. {extension}</span>}
    </span>
  );

  return (
    <div className={classes}>
      {linkEl}
      {hours && <div className="usa-phone__hours">{hours}</div>}
    </div>
  );
}
