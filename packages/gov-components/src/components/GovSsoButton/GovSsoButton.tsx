import { sanitizeHref } from '../../utils/sanitizeHref';

export type SsoProvider = 'logingov' | 'idme' | 'cac' | 'piv';

const PROVIDER_LABELS: Record<SsoProvider, string> = {
  logingov: 'Login.gov',
  idme: 'ID.me',
  cac: 'CAC',
  piv: 'PIV card',
};

export interface GovSsoButtonProps {
  provider: SsoProvider;
  href: string;
  label?: string;
  fullWidth?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

export function GovSsoButton({
  provider,
  href,
  label,
  fullWidth,
  onClick,
  className,
}: GovSsoButtonProps) {
  if (!PROVIDER_LABELS[provider]) {
    // eslint-disable-next-line no-console
    console.warn(`[GovSsoButton] Unknown provider: "${provider}". Rendering with generic styling.`);
  }
  const displayLabel = label ?? `Sign in with ${PROVIDER_LABELS[provider] ?? provider}`;

  const classes = [
    'usa-button',
    'usa-gov-sso-button',
    `usa-gov-sso-button--${provider}`,
    fullWidth ? 'usa-button--full-width' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <a
      href={sanitizeHref(href)}
      className={classes}
      onClick={onClick}
    >
      <span aria-hidden="true" className="usa-gov-sso-button__logo" />
      {displayLabel}
    </a>
  );
}
