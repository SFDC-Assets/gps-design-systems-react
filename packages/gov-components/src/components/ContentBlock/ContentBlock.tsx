import type { ReactNode } from 'react';

export interface ContentBlockProps {
  children: ReactNode;
  heading?: string;
  headingLevel?: 2 | 3 | 4 | 5;
  intro?: string;
  maxWidth?: 'prose' | 'wide' | 'full';
  className?: string;
}

export function ContentBlock({
  children,
  heading,
  headingLevel = 2,
  intro,
  maxWidth = 'prose',
  className,
}: ContentBlockProps) {
  const classes = [
    'usa-content-block',
    maxWidth === 'prose' ? 'usa-content-block--prose' : null,
    maxWidth === 'wide' ? 'usa-content-block--wide' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const HeadingTag = `h${headingLevel}` as 'h2' | 'h3' | 'h4' | 'h5';

  return (
    <div className={classes}>
      {heading && (
        <HeadingTag className="usa-content-block__heading">{heading}</HeadingTag>
      )}
      {intro && <p className="usa-intro">{intro}</p>}
      <div className="usa-prose">{children}</div>
    </div>
  );
}
