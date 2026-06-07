import { useState, useId } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export type SocialPlatform = 'twitter' | 'facebook' | 'linkedin' | 'email' | 'copy';

const DEFAULT_PLATFORMS: SocialPlatform[] = ['twitter', 'facebook', 'linkedin', 'email', 'copy'];

const PLATFORM_LABELS: Record<SocialPlatform, string> = {
  twitter: 'Share on Twitter',
  facebook: 'Share on Facebook',
  linkedin: 'Share on LinkedIn',
  email: 'Share via Email',
  copy: 'Copy link',
};

export interface SocialShareProps {
  url: string;
  title?: string;
  platforms?: SocialPlatform[];
  label?: string;
  variant?: 'default' | 'floating';
  onShare?: (platform: SocialPlatform) => void;
  className?: string;
}

function buildShareUrl(platform: SocialPlatform, url: string, title?: string): string {
  const encoded = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title ?? '');
  switch (platform) {
    case 'twitter':
      return `https://twitter.com/intent/tweet?url=${encoded}&text=${encodedTitle}`;
    case 'facebook':
      return `https://www.facebook.com/sharer/sharer.php?u=${encoded}`;
    case 'linkedin':
      return `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`;
    case 'email':
      return `mailto:?subject=${encodedTitle}&body=${encoded}`;
    default:
      return '#';
  }
}

export function SocialShare({
  url,
  title,
  platforms = DEFAULT_PLATFORMS,
  label = 'Share this page',
  variant,
  onShare,
  className,
}: SocialShareProps) {
  const [copied, setCopied] = useState(false);
  // Sanitize the url prop once: blocks javascript: and data: schemes that could
  // propagate into mailto: body parameters or third-party share URLs.
  const safeUrl = sanitizeHref(url);

  const rootClasses = [
    'usa-social-share',
    variant === 'floating' ? 'usa-social-share--floating' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  function handleCopy() {
    // Optimistically show confirmation immediately (LWS-safe: no await needed for UI)
    setCopied(true);
    onShare?.('copy');
    setTimeout(() => setCopied(false), 2000);
    // Write to clipboard in background; ignore errors (clipboard may be unavailable)
    navigator.clipboard.writeText(safeUrl).catch(() => {});
  }

  const headingId = useId();

  return (
    <section className={rootClasses} aria-labelledby={headingId}>
      <p id={headingId} className="usa-social-share__label">{label}</p>
      <ul className="usa-social-share__list">
        {platforms.map((platform) => {
          if (platform === 'copy') {
            return (
              <li key={platform} className="usa-social-share__item">
                <button
                  type="button"
                  className="usa-social-share__button usa-social-share__button--copy"
                  onClick={handleCopy}
                  aria-label={PLATFORM_LABELS[platform]}
                >
                  <svg aria-hidden="true" focusable="false" className="usa-icon" viewBox="0 0 24 24">
                    <path d="M16 1H4a2 2 0 0 0-2 2v14h2V3h12V1zm3 4H8a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm0 16H8V7h11v14z" />
                  </svg>
                  {copied ? <span>Copied!</span> : <span>{PLATFORM_LABELS[platform]}</span>}
                </button>
              </li>
            );
          }

          const shareUrl = buildShareUrl(platform, safeUrl, title);
          const isEmail = platform === 'email';

          return (
            <li key={platform} className="usa-social-share__item">
              <a
                className={`usa-social-share__button usa-social-share__button--${platform}`}
                href={shareUrl}
                aria-label={PLATFORM_LABELS[platform]}
                target={isEmail ? undefined : '_blank'}
                rel={isEmail ? undefined : 'noopener noreferrer'}
                onClick={() => onShare?.(platform)}
              >
                <svg aria-hidden="true" focusable="false" className="usa-icon" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span>{PLATFORM_LABELS[platform]}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
