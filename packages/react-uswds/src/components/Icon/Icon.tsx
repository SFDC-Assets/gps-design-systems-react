/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { useAssets } from '../../hooks/useAssets';

const SIZE_VALUES = new Set([
  'size-3',
  'size-4',
  'size-5',
  'size-6',
  'size-7',
  'size-8',
  'size-9',
]);

export interface IconProps extends React.SVGAttributes<SVGSVGElement> {
  name?: string;
  title?: string;
  size?: string;
}

export function Icon({ name = '', title = '', size = '', className: classNameProp, ...rest }: IconProps) {
  const { spriteUrl } = useAssets();

  const href = `${spriteUrl}#${name}`;

  const className = [
    'usa-icon',
    size && SIZE_VALUES.has(size) ? `usa-icon--${size}` : '',
    classNameProp,
  ]
    .filter(Boolean)
    .join(' ');

  const titleId = title ? `icon-title-${name}` : undefined;
  const ariaHidden = title ? undefined : ('true' as const);
  const ariaLabelledby = title ? titleId : undefined;

  return (
    <svg
      className={className}
      aria-hidden={ariaHidden}
      aria-labelledby={ariaLabelledby}
      focusable="false"
      role={title ? 'img' : undefined}
      {...rest}
    >
      {title && <title id={titleId}>{title}</title>}
      <use href={href} />
    </svg>
  );
}
