/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * GAP-1: DatePicker locale-desynchronization tests.
 *
 * SfGpsDsUsGovProvider carries userLocale. When a non-en-US locale is active,
 * the calendar toggle aria-label, placeholder, and month names should reflect
 * that locale. These tests document the gap and will pass once DatePicker reads
 * userLocale from context.
 */
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DatePicker } from '../DatePicker';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function renderWithLocale(ui: React.ReactElement, locale: string) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets" userLocale={locale}>
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

// ---------------------------------------------------------------------------
// GAP-1a: calendar toggle aria-label must not say "not set" when a value
// exists, regardless of locale.
//
// Mechanism: DatePicker reads valueProp (ISO string) directly into the
// aria-label. If an LWC caller passes a correctly formed ISO value under any
// locale, the label should reflect it. Currently it always interpolates
// valueProp verbatim — which is correct for ISO — but the label says
// "not set" when valueProp is '' (the initial render after a locale switch
// that resets controlled state). This test confirms the label is NOT
// "not set" when a real value is present.
// ---------------------------------------------------------------------------

describe('DatePicker — GAP-1: locale-aware toggle label', () => {
  it('[GAP-1a] toggle aria-label reflects the ISO value, not "not set", when value is present', () => {
    renderWithLocale(
      <DatePicker label="Date de naissance" value="2026-06-15" onChange={() => {}} />,
      'fr-FR'
    );
    const toggleBtn = screen.getByRole('button', { name: /toggle calendar/i });
    // Must NOT say "not set" when a value is provided
    expect(toggleBtn.getAttribute('aria-label')).not.toMatch(/not set/i);
    // Must include the ISO value so AT users know what is selected
    expect(toggleBtn.getAttribute('aria-label')).toContain('2026-06-15');
  });

  it('[GAP-1b] toggle aria-label says "not set" only when value is truly empty', () => {
    renderWithLocale(
      <DatePicker label="Date" value="" onChange={() => {}} />,
      'fr-FR'
    );
    const toggleBtn = screen.getByRole('button', { name: /toggle calendar/i });
    expect(toggleBtn.getAttribute('aria-label')).toMatch(/not set/i);
  });

  // ---------------------------------------------------------------------------
  // GAP-1c: The placeholder text is hardcoded "mm/dd/yyyy" in English. Under
  // a non-en-US locale (e.g. fr-FR uses dd/mm/yyyy) the placeholder is wrong
  // and will mislead sighted users AND screen reader users who read placeholder
  // text as a hint about expected format.
  //
  // WCAG 3.3.2 Labels or Instructions — Level A.
  // The fix: DatePicker should read userLocale from AppConfigProvider context
  // and derive the correct placeholder string. This test will FAIL until that
  // is implemented.
  // ---------------------------------------------------------------------------

  it('[GAP-1c] placeholder reflects locale date order for fr-FR (dd/mm/yyyy)', () => {
    renderWithLocale(
      <DatePicker label="Date" value="" onChange={() => {}} />,
      'fr-FR'
    );
    // Intl.DateTimeFormat('fr-FR') produces dd/mm/yyyy in Node/jsdom ICU data.
    const input = screen.getByPlaceholderText('dd/mm/yyyy');
    // The input must NOT still show the US-format placeholder under fr-FR
    expect(input).toBeInTheDocument();
    expect(input.getAttribute('placeholder')).not.toBe('mm/dd/yyyy');
  });

  // ---------------------------------------------------------------------------
  // GAP-1d: When locale switches mid-session (SPA nav without full reload),
  // a valid value that was committed as ISO must still be accessible after the
  // switch. The toggle button aria-label must continue to announce the value
  // rather than regressing to "not set".
  //
  // This tests the re-render contract: parent updates userLocale prop, DatePicker
  // must not lose the value announcement.
  // ---------------------------------------------------------------------------

  it('[GAP-1d] re-render with different locale preserves the value in toggle aria-label', () => {
    const { rerender } = renderWithLocale(
      <DatePicker label="Date" value="2026-06-15" onChange={() => {}} />,
      'en-US'
    );

    // Simulate locale switch — rerender with fr-FR wrapper
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets" userLocale="fr-FR">
        <DatePicker label="Date" value="2026-06-15" onChange={() => {}} />
      </SfGpsDsUsGovProvider>
    );

    const toggleBtn = screen.getByRole('button', { name: /toggle calendar/i });
    expect(toggleBtn.getAttribute('aria-label')).not.toMatch(/not set/i);
    expect(toggleBtn.getAttribute('aria-label')).toContain('2026-06-15');
  });

  // ---------------------------------------------------------------------------
  // GAP-1e: The calendar grid aria-label uses MONTHS[] (English month names)
  // regardless of locale. Under fr-FR, NVDA will read "June 2026" from the
  // aria-label while the OS language says "juin". This is not a blocker but
  // documents the gap.
  //
  // WCAG 3.1.2 Language of Parts — Level AA (documented here for completeness).
  // ---------------------------------------------------------------------------

  it('[GAP-1e] calendar grid aria-label uses locale-appropriate month name for fr-FR', () => {
    renderWithLocale(
      <DatePicker label="Date" value="2026-06-15" onChange={() => {}} />,
      'fr-FR'
    );
    fireEvent.click(screen.getByRole('button', { name: /toggle calendar/i }));
    const calendarGrid = document.querySelector('[role="grid"]');
    // Under fr-FR the month should be "juin", not "June"
    expect(calendarGrid).toHaveAttribute('aria-label', expect.not.stringContaining('June'));
  });
});
