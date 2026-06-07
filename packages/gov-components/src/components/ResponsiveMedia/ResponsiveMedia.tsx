import type { ReactNode } from 'react';

export interface ResponsiveMediaProps {
  children: ReactNode;
  ratio?: '16x9' | '4x3' | '1x1';
  className?: string;
}

export function ResponsiveMedia({
  children,
  ratio = '16x9',
  className,
}: ResponsiveMediaProps) {
  const classes = [
    'usa-responsive-media',
    `usa-responsive-media--${ratio}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {children}
    </div>
  );
}
