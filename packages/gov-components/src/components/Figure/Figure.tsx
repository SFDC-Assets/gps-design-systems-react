import type { ReactNode } from 'react';

export interface FigureProps {
  src: string;
  alt: string;
  caption?: ReactNode;
  credit?: string;
  loading?: 'lazy' | 'eager';
  width?: number;
  height?: number;
  className?: string;
}

export function Figure({
  src,
  alt,
  caption,
  credit,
  loading = 'lazy',
  width,
  height,
  className,
}: FigureProps) {
  const hasCaption = caption || credit;

  return (
    <figure className={['usa-figure', className].filter(Boolean).join(' ')}>
      <img
        className="usa-figure__img"
        src={src}
        alt={alt}
        loading={loading}
        width={width}
        height={height}
      />
      {hasCaption && (
        <figcaption>
          {caption && <span className="usa-figure__caption">{caption}</span>}
          {credit && <span className="usa-figure__credit">{credit}</span>}
        </figcaption>
      )}
    </figure>
  );
}
