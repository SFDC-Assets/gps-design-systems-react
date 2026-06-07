import { useId, useState } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type SocialPlatformFollow = 'twitter' | 'facebook' | 'linkedin' | 'instagram' | 'youtube';

export interface SocialFollowLink {
  platform: SocialPlatformFollow;
  href: string;
}

export interface FollowProps {
  heading?: string;
  newsletterAction?: string;
  onSubscribe?: (email: string) => void;
  socialLinks?: SocialFollowLink[];
  className?: string;
}

const PLATFORM_LABELS: Record<SocialPlatformFollow, string> = {
  twitter: 'Follow on Twitter (opens in new tab)',
  facebook: 'Follow on Facebook (opens in new tab)',
  linkedin: 'Follow on LinkedIn (opens in new tab)',
  instagram: 'Follow on Instagram (opens in new tab)',
  youtube: 'Subscribe on YouTube (opens in new tab)',
};

export function Follow({
  heading = 'Stay connected',
  newsletterAction,
  onSubscribe,
  socialLinks,
  className,
}: FollowProps) {
  const [email, setEmail] = useState('');
  const headingId = useId();
  const emailId = useId();

  const hasSocialLinks = socialLinks && socialLinks.length > 0;
  const hasNewsletter = !!(newsletterAction || onSubscribe);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    onSubscribe?.(email);
  }

  return (
    <section
      className={['usa-follow', className].filter(Boolean).join(' ')}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="usa-follow__heading">{heading}</h2>

      {hasNewsletter && (
        <div className="usa-follow__newsletter">
          <form
            action={newsletterAction}
            method={newsletterAction ? 'post' : undefined}
            onSubmit={handleSubmit}
          >
            <label htmlFor={emailId} className="usa-label">
              Subscribe to email updates
            </label>
            <input
              id={emailId}
              className="usa-input"
              type="email"
              name="email"
              required
              autoComplete="email"
              aria-label="Subscribe to email updates"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="usa-button">
              Subscribe
            </button>
          </form>
        </div>
      )}

      {hasSocialLinks && (
        <div className="usa-follow__social">
          <ul className="usa-follow__social-list">
            {socialLinks!.map((link) => (
              <li key={link.platform}>
                <a
                  href={sanitizeHref(link.href)}
                  aria-label={PLATFORM_LABELS[link.platform]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="usa-follow__social-link"
                >
                  {link.platform}
                  <span className="usa-sr-only"> (opens in new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
