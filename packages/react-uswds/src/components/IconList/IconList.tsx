/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import React from 'react';
import { useAssets } from '../../hooks/useAssets';

const VALID_COLORS = new Set([
  '',
  'primary',
  'base',
  'accent-cool',
  'accent-warm',
  'secondary',
  'success',
  'warning',
  'error',
  'info',
  'emergency',
]);

const VALID_SIZES = new Set(['', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl']);

export interface IconListItem {
  icon: string;
  content: string;
  iconColor?: string;
}

export interface IconListProps extends React.HTMLAttributes<HTMLUListElement> {
  items?: IconListItem[];
  color?: string;
  size?: string;
}

export function IconList({ items = [], color = '', size = '', className: classNameProp, ...rest }: IconListProps) {
  const { spriteUrl } = useAssets();

  const resolvedColor = VALID_COLORS.has(color) ? color : '';
  const resolvedSize = VALID_SIZES.has(size) ? size : '';

  const listClassName = [
    'usa-icon-list',
    resolvedColor ? `usa-icon-list--${resolvedColor}` : '',
    resolvedSize ? `usa-icon-list--size-${resolvedSize}` : '',
    classNameProp,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <ul className={listClassName} {...rest}>
      {items.map((item) => {
        const iconClass = [
          'usa-icon-list__icon',
          item.iconColor ? `text-${item.iconColor}` : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <li
            key={`${item.icon}-${item.content}`}
            className="usa-icon-list__item"
          >
            <div className={iconClass}>
              <svg
                className="usa-icon"
                aria-hidden="true"
                focusable="false"
                role="img"
              >
                <use href={`${spriteUrl}#${item.icon}`} />
              </svg>
            </div>
            <div className="usa-icon-list__content">{item.content}</div>
          </li>
        );
      })}
    </ul>
  );
}
