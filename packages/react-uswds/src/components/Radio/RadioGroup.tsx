/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { type ReactNode } from 'react';

export interface RadioGroupProps {
  /** Group label rendered as a <legend>. Required for USWDS accessibility guidance. */
  legend?: string;
  /**
   * When true the legend is visually hidden but remains in the accessibility tree.
   * Use when a surrounding heading already conveys the group label.
   */
  legendSrOnly?: boolean;
  children?: ReactNode;
}

/**
 * Wraps related `<Radio>` items in a `<fieldset>` + `<legend>` as required
 * by USWDS accessibility guidance and WCAG 1.3.1 (Info and Relationships).
 *
 * Every set of radio buttons that share a common question or label MUST be
 * wrapped in a RadioGroup so assistive technology can announce the group context.
 */
export function RadioGroup({
  legend = '',
  legendSrOnly = false,
  children,
}: RadioGroupProps) {
  return (
    <fieldset className="usa-fieldset">
      {legend && (
        <legend
          className={
            legendSrOnly ? 'usa-legend usa-sr-only' : 'usa-legend'
          }
        >
          {legend}
        </legend>
      )}
      {children}
    </fieldset>
  );
}
