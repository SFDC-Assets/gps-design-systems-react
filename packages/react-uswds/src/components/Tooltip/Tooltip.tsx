/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type ReactNode, useState, useRef, cloneElement, isValidElement, Children } from 'react';
import React from 'react';
import { useUniqueId } from '../../hooks/useUniqueId';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps extends React.HTMLAttributes<HTMLSpanElement> {
  label?: string;
  position?: TooltipPosition;
  wrapperClass?: string;
  children?: ReactNode;
}

const VALID_POSITIONS = new Set<TooltipPosition>([
  'top',
  'bottom',
  'left',
  'right',
]);

export function Tooltip({
  label = '',
  position = 'top',
  wrapperClass = '',
  children,
  className: classNameProp,
  ...rest
}: TooltipProps) {
  const resolvedPosition: TooltipPosition = VALID_POSITIONS.has(position)
    ? position
    : 'top';
  const [visible, setVisible] = useState(false);
  const suppressBlurRef = useRef(false);
  const tooltipId = useUniqueId('tooltip-body');

  const wrapperClassName = ['usa-tooltip', wrapperClass, classNameProp]
    .filter(Boolean)
    .join(' ');

  const bodyClassName = [
    'usa-tooltip__body',
    `usa-tooltip__body--${resolvedPosition}`,
    visible ? 'is-set is-visible' : '',
  ]
    .filter(Boolean)
    .join(' ');

  // Inject aria-describedby onto the single focusable trigger child so AT
  // announces the tooltip body when the trigger receives focus or hover.
  // Merge with any existing aria-describedby the consumer already set —
  // unconditional overwrite would silently sever hint/error ID associations.
  const child = Children.count(children) === 1 ? Children.only(children) : null;
  const trigger =
    child && isValidElement(child)
      ? (() => {
          const existingDescribedBy = (child.props as { 'aria-describedby'?: string })['aria-describedby'];
          const merged = existingDescribedBy
            ? `${existingDescribedBy} ${tooltipId}`
            : tooltipId;
          const existingKeyDown = (child.props as { onKeyDown?: (e: React.KeyboardEvent) => void }).onKeyDown;
          const existingClassName = (child.props as { className?: string }).className;
          const mergedClassName = existingClassName
            ? `${existingClassName} usa-tooltip__trigger`
            : 'usa-tooltip__trigger';
          return cloneElement(child as React.ReactElement<{ 'aria-describedby'?: string; className?: string; onKeyDown?: (e: React.KeyboardEvent) => void }>, {
            'aria-describedby': merged,
            className: mergedClassName,
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                suppressBlurRef.current = true;
                setVisible(false);
              }
              existingKeyDown?.(e);
            },
          });
        })()
      : children;

  return (
    <span
      className={wrapperClassName}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => { if (!suppressBlurRef.current) setVisible(true); }}
      onBlur={() => {
        if (suppressBlurRef.current) {
          suppressBlurRef.current = false;
          return;
        }
        setVisible(false);
      }}
      {...rest}
    >
      {trigger}
      <span
        id={tooltipId}
        className={bodyClassName}
        role="tooltip"
      >
        {label}
      </span>
    </span>
  );
}
