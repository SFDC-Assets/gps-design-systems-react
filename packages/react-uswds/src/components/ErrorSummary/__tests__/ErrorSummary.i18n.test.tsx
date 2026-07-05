/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * GAP-2: Bilingual validation routing — language attribution on error messages.
 *
 * ErrorItem has no `lang` field. When an Apex backend surfaces a validation
 * message in a language that differs from the UI overlay locale, the rendered
 * error text has no `lang` attribute. Screen readers (NVDA, JAWS, VoiceOver)
 * use element language to select the correct TTS voice engine and pronunciation
 * rules. Without it, Spanish strings are pronounced with English phonemes.
 *
 * WCAG 3.1.2 Language of Parts — Level AA.
 * Section 508 §1194.22(n) — equivalent of WCAG 1.3.1 + 3.1.2.
 *
 * These tests will FAIL until ErrorItem gains a `lang` field and ErrorSummary
 * renders it as a `lang` attribute on the error text node.
 */
import { render, screen } from '@testing-library/react';
import { ErrorSummary } from '../ErrorSummary';
import type { ErrorItem } from '../ErrorSummary';

// ---------------------------------------------------------------------------
// GAP-2a: A Spanish error message must carry lang="es" on its containing
// element so AT switches to the Spanish TTS voice engine.
// ---------------------------------------------------------------------------

describe('ErrorSummary — GAP-2: language attribution on error messages', () => {
  it('[GAP-2a] error link for a Spanish message has lang="es" attribute', () => {
    const errors: ErrorItem[] = [
      { message: 'El campo es obligatorio', fieldId: 'input-name', lang: 'es' },
    ];
    render(<ErrorSummary errors={errors} />);
    const link = screen.getByText('El campo es obligatorio').closest('a') ?? screen.getByText('El campo es obligatorio');
    // The element carrying the error text must have lang="es" so NVDA/JAWS
    // switch to the Spanish voice engine before reading the string.
    expect(link).toHaveAttribute('lang', 'es');
  });

  it('[GAP-2b] error link with no lang field has no lang attribute (default — no spurious annotation)', () => {
    const errors: ErrorItem[] = [
      { message: 'Name is required', fieldId: 'input-name' },
    ];
    render(<ErrorSummary errors={errors} />);
    const link = screen.getByText('Name is required').closest('a') ?? screen.getByText('Name is required');
    // When no lang is provided, the attribute must be absent — not lang="",
    // which AT interprets as "unknown language" and may suppress voice switch.
    expect(link).not.toHaveAttribute('lang');
  });

  it('[GAP-2c] mixed-language error list renders each error with its own lang attribute', () => {
    const errors: ErrorItem[] = [
      { message: 'Name is required', fieldId: 'input-name' },
      { message: 'El campo es obligatorio', fieldId: 'input-org', lang: 'es' },
      { message: 'Ce champ est requis', fieldId: 'input-city', lang: 'fr' },
    ];
    render(<ErrorSummary errors={errors} />);

    const enLink = screen.getByText('Name is required').closest('a') ?? screen.getByText('Name is required');
    expect(enLink).not.toHaveAttribute('lang');

    const esLink = screen.getByText('El campo es obligatorio').closest('a') ?? screen.getByText('El campo es obligatorio');
    expect(esLink).toHaveAttribute('lang', 'es');

    const frLink = screen.getByText('Ce champ est requis').closest('a') ?? screen.getByText('Ce champ est requis');
    expect(frLink).toHaveAttribute('lang', 'fr');
  });

  // ---------------------------------------------------------------------------
  // GAP-2d: The role="alert" container on ErrorSummary carries no lang
  // attribute. When ALL errors are in the same non-UI language (e.g. all
  // Spanish), the lang attribute should be on the alert container itself so
  // the live-region announcement — which fires once on mount — is read in the
  // correct voice.
  // ---------------------------------------------------------------------------

  it('[GAP-2d] when all errors share the same lang, the alert container carries that lang', () => {
    const errors: ErrorItem[] = [
      { message: 'El campo es obligatorio', fieldId: 'field-1', lang: 'es' },
      { message: 'Por favor ingrese un valor válido', fieldId: 'field-2', lang: 'es' },
    ];
    render(<ErrorSummary errors={errors} />);
    const alert = screen.getByRole('alert');
    // All errors are Spanish — the container should declare lang="es" so the
    // live-region announcement fires in the Spanish TTS voice.
    expect(alert).toHaveAttribute('lang', 'es');
  });

  it('[GAP-2e] when errors have mixed languages, the alert container has no lang (defers to per-item)', () => {
    const errors: ErrorItem[] = [
      { message: 'Name is required', fieldId: 'field-1' },
      { message: 'El campo es obligatorio', fieldId: 'field-2', lang: 'es' },
    ];
    render(<ErrorSummary errors={errors} />);
    const alert = screen.getByRole('alert');
    // Mixed languages — no single lang can describe the container. Per-item
    // lang attributes carry the language. Container must not have lang.
    expect(alert).not.toHaveAttribute('lang');
  });

  // ---------------------------------------------------------------------------
  // GAP-2f: Inline field-level error spans (rendered by ComboBox, DatePicker,
  // etc.) also lack a lang surface. This test uses ErrorSummary as the
  // representative case, but the same fix is needed across all form components.
  // Documented here as an integration note; tested on ErrorSummary as the
  // simplest surface.
  // ---------------------------------------------------------------------------

  it('[GAP-2f] heading text is not affected by error-item lang — it stays unlabelled', () => {
    const errors: ErrorItem[] = [
      { message: 'El campo es obligatorio', fieldId: 'field-1', lang: 'es' },
    ];
    render(<ErrorSummary errors={errors} />);
    // The heading "There is a problem" is in the UI language (English).
    // It must NOT inherit lang="es" from the error list items.
    const heading = screen.getByText('There is a problem');
    expect(heading).not.toHaveAttribute('lang');
  });
});
