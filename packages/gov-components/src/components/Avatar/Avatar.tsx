import { useState } from 'react';
import { sanitizeHref } from '../../utils/sanitizeHref';

export interface AvatarProps {
  name: string;
  src?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  shape?: 'circle' | 'square';
  href?: string;
  linkLabel?: string;
  online?: boolean;
  className?: string;
}

function extractInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0].charAt(0).toUpperCase();
  return (words[0].charAt(0) + words[words.length - 1].charAt(0)).toUpperCase();
}

export function Avatar({
  name,
  src,
  size,
  shape,
  href,
  linkLabel,
  online,
  className,
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);

  const rootClasses = [
    'usa-avatar',
    size === 'sm' ? 'usa-avatar--sm' : null,
    size === 'lg' ? 'usa-avatar--lg' : null,
    size === 'xs' ? 'usa-avatar--xs' : null,
    shape === 'square' ? 'usa-avatar--square' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const showInitials = !src || imgError;
  const isLinked = Boolean(href);

  const photo = !showInitials ? (
    <img
      className="usa-avatar__img"
      src={src}
      alt={isLinked ? '' : name}
      onError={() => setImgError(true)}
    />
  ) : (
    <span className="usa-avatar__initials" aria-hidden="true">
      {extractInitials(name)}
    </span>
  );

  const onlineIndicator = online ? (
    <span className="usa-avatar__online-indicator" aria-hidden="true" />
  ) : null;

  const onlineSrOnly = online ? (
    <span className="usa-sr-only">{name} is online</span>
  ) : null;

  const inner = (
    <>
      {photo}
      {onlineIndicator}
      {onlineSrOnly}
    </>
  );

  if (isLinked) {
    return (
      <a
        className={rootClasses}
        href={sanitizeHref(href)}
        aria-label={linkLabel || name}
      >
        {inner}
      </a>
    );
  }

  return <div className={rootClasses}>{inner}</div>;
}
