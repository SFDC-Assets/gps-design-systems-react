import type { ReactNode } from 'react';

export interface HighlightProps {
  children: ReactNode;
  heading?: string;
  headingLevel?: 3 | 4 | 5;
  size?: 'sm' | 'md' | 'lg';
  color?: 'default' | 'primary' | 'secondary';
  className?: string;
}

export function Highlight({
  children,
  heading,
  headingLevel = 3,
  size,
  color,
  className,
}: HighlightProps) {
  const classes = [
    'usa-highlight',
    size === 'sm' ? 'usa-highlight--sm' : null,
    size === 'lg' ? 'usa-highlight--lg' : null,
    color === 'primary' ? 'usa-highlight--primary' : null,
    color === 'secondary' ? 'usa-highlight--secondary' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const HeadingTag = `h${headingLevel}` as 'h3' | 'h4' | 'h5';

  return (
    <aside className={classes} role="note">
      {heading && <HeadingTag>{heading}</HeadingTag>}
      <p>{children}</p>
    </aside>
  );
}
