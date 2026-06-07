import { sanitizeHref } from '../../utils/sanitizeHref';

const VALID_DIRECTIONS = new Set(['prev', 'next', 'up', 'down']);

const ARROWS: Record<string, string> = {
  prev: '←',
  next: '→',
  up: '↑',
  down: '↓',
};

export interface DirectionLink {
  direction: 'prev' | 'next' | 'up' | 'down';
  href: string;
  label: string;
  sublabel?: string;
}

export interface DirectionLinksProps {
  links: DirectionLink[];
  layout?: 'horizontal' | 'vertical';
  className?: string;
}

export function DirectionLinks({ links, layout, className }: DirectionLinksProps) {
  const rootClasses = [
    'usa-direction-links',
    layout === 'vertical' ? 'usa-direction-links--vertical' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <nav className={rootClasses}>
      {links.map((link) => {
        if (!VALID_DIRECTIONS.has(link.direction)) {
          // eslint-disable-next-line no-console
          console.warn(`[DirectionLinks] Unknown direction: "${link.direction}". Expected: prev, next, up, down.`);
        }

        const linkClasses = [
          'usa-direction-links__link',
          `usa-direction-links__link--${link.direction}`,
        ].join(' ');

        return (
          <a key={link.direction} className={linkClasses} href={sanitizeHref(link.href)}>
            <span aria-hidden="true" className="usa-direction-links__icon">
              {ARROWS[link.direction] ?? '→'}
            </span>
            <span className="usa-direction-links__label">
              {link.label}
              {link.sublabel && (
                <span className="usa-direction-links__sublabel">{link.sublabel}</span>
              )}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
