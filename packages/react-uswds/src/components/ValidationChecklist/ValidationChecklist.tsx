/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */

export interface ValidationChecklistItem {
  id: string;
  label: string;
  /** When true the item is marked as satisfied (check icon, success color). */
  valid: boolean;
}

export interface ValidationChecklistProps {
  items: ValidationChecklistItem[];
  /** Accessible label for the checklist (announced by screen readers). */
  ariaLabel?: string;
}

/**
 * Progressive validation checklist — typically used alongside a password input
 * to show which requirements have been met in real time.
 *
 * Renders a `usa-checklist` with per-item `usa-checklist__item--checked` state.
 * Icon presentation via USWDS CSS; no SVG sprite reference needed.
 */
export function ValidationChecklist({
  items,
  ariaLabel = 'Requirements checklist',
}: ValidationChecklistProps) {
  return (
    <ul className="usa-checklist" aria-label={ariaLabel}>
      {items.map((item) => (
        <li
          key={item.id}
          className={[
            'usa-checklist__item',
            item.valid ? 'usa-checklist__item--checked' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {item.label}
        </li>
      ))}
    </ul>
  );
}
