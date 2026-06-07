import { useId } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type ContactChannelType = 'phone' | 'email' | 'tty' | 'online' | 'in-person';

export interface ChannelValue {
  value: string;
  href: string;
}

export interface ContactChannel {
  type: ContactChannelType;
  label: string;
  primary: ChannelValue;
  secondary?: ChannelValue;
  hours?: string;
  notes?: string[];
  icon?: React.ReactNode;
}

export interface MultiChannelContactProps {
  channels: ContactChannel[];
  heading?: string;
  className?: string;
}

export function MultiChannelContact({
  channels,
  heading = 'Contact us',
  className,
}: MultiChannelContactProps) {
  const headingId = useId();

  return (
    <section
      className={['usa-contact', className].filter(Boolean).join(' ')}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="usa-contact__heading">{heading}</h2>
      <ul className="usa-contact__list">
        {channels.map((ch, i) => {
          const isTty = ch.type === 'tty';
          const ariaLabel = isTty ? `TTY: ${ch.primary.value}` : undefined;

          return (
            <li key={i} className="usa-contact__channel">
              {ch.icon && (
                <span aria-hidden="true" className="usa-contact__icon">{ch.icon}</span>
              )}
              <div className="usa-contact__body">
                <p className="usa-contact__label">{ch.label}</p>
                <a
                  href={sanitizeHref(ch.primary.href)}
                  className="usa-link usa-contact__link"
                  aria-label={ariaLabel}
                >
                  {ch.primary.value}
                </a>
                {ch.secondary && (
                  <a href={sanitizeHref(ch.secondary.href)} className="usa-link usa-contact__link-secondary">
                    {ch.secondary.value}
                  </a>
                )}
                {ch.hours && (
                  <p className="usa-contact__hours">{ch.hours}</p>
                )}
                {ch.notes?.map((note, ni) => (
                  <p key={ni} className="usa-contact__note">{note}</p>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
