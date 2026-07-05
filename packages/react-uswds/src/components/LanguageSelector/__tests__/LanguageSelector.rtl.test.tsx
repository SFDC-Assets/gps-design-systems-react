/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * GAP-3: RTL keyboard-navigation inversion in LanguageSelector, and
 *        dir attribute propagation for StepIndicator and ComboBox.
 *
 * LanguageSelector hardcodes ArrowRight → next / ArrowLeft → previous. In RTL
 * reading order (e.g. Arabic, Hebrew, Persian), the user's spatial expectation
 * is reversed: ArrowLeft should advance, ArrowRight should retreat. Screen
 * reader users under NVDA+Firefox in RTL mode navigate left-to-right through
 * the DOM (which is visually right-to-left), so the mismatch between the key
 * they press and the focus movement will disorient them.
 *
 * WCAG 2.1.1 Keyboard — Level A.
 *
 * These tests will FAIL until LanguageSelector reads a `dir` prop (or derives
 * direction from the document / context) and swaps the arrow-key mapping.
 */
import { render, screen, fireEvent } from '@testing-library/react';
import { LanguageSelector } from '../LanguageSelector';
import { StepIndicator } from '../../StepIndicator/StepIndicator';
import { ComboBox } from '../../ComboBox/ComboBox';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';
import type { StepInput } from '../../StepIndicator/StepIndicator';
import type { ComboOption } from '../../ComboBox/ComboBox';

const LANGUAGES = [
  { lang: 'en', label: 'English', href: '/?lang=en' },
  { lang: 'ar', label: 'العربية', href: '/?lang=ar' },
  { lang: 'he', label: 'עברית', href: '/?lang=he' },
];

// ---------------------------------------------------------------------------
// GAP-3a: In RTL context, ArrowLeft must advance focus (not retreat).
//
// The LanguageSelector today maps ArrowRight → next unconditionally. Under RTL
// layout the "next" language visually appears to the LEFT. A RTL keyboard user
// pressing ArrowLeft to move to the next item will instead move to the previous
// one — the opposite of their intent.
//
// Fix: LanguageSelector needs a `dir` prop (or reads document.dir) and inverts
// the ArrowLeft / ArrowRight mapping when dir === 'rtl'.
// ---------------------------------------------------------------------------

describe('LanguageSelector — GAP-3: RTL arrow-key inversion', () => {
  it('[GAP-3a] ArrowLeft advances focus in RTL context (not retreats)', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" dir="rtl" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const links = screen.getAllByRole('link');
    // Start focus on the first link (English — leftmost in LTR, rightmost in RTL)
    links[0].focus();
    // In RTL, ArrowLeft moves toward the "next" item (visually to the left)
    fireEvent.keyDown(screen.getByRole('navigation'), { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(links[1]);
  });

  it('[GAP-3b] ArrowRight retreats focus in RTL context (not advances)', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="ar" dir="rtl" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const links = screen.getAllByRole('link');
    links[1].focus();
    // In RTL, ArrowRight moves toward the "previous" item
    fireEvent.keyDown(screen.getByRole('navigation'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(links[0]);
  });

  it('[GAP-3c] ArrowLeft wraps from last DOM link to first in RTL context (advance past end)', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="ar" dir="rtl" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const links = screen.getAllByRole('link');
    // In RTL, ArrowLeft = advance (++index). From the last item, advance wraps to first.
    links[links.length - 1].focus();
    fireEvent.keyDown(screen.getByRole('navigation'), { key: 'ArrowLeft' });
    expect(document.activeElement).toBe(links[0]);
  });

  it('[GAP-3d] LTR behaviour is unaffected when dir is not rtl (regression guard)', () => {
    render(<LanguageSelector languages={LANGUAGES} currentLang="en" />);
    fireEvent.click(document.querySelector('button.usa-language__primary-link')!);
    const links = screen.getAllByRole('link');
    links[0].focus();
    fireEvent.keyDown(screen.getByRole('navigation'), { key: 'ArrowRight' });
    expect(document.activeElement).toBe(links[1]);
  });
});

// ---------------------------------------------------------------------------
// GAP-3e: StepIndicator must set dir="rtl" on its <ol> when the document or
// wrapper context is RTL. Without it, browsers render the list items in RTL
// visual order (step 3 on the left, step 1 on the right) but the DOM order
// remains LTR, so aria-current still points to the DOM-first item — which the
// user sees visually on the right side. AT reads step 1 as current while
// the user sees step 3 visually prominent.
//
// WCAG 1.3.2 Meaningful Sequence — Level A.
// ---------------------------------------------------------------------------

const STEPS: StepInput[] = [
  { label: 'Personal info', status: 'complete' },
  { label: 'Account setup', status: 'current' },
  { label: 'Review', status: 'incomplete' },
];

describe('StepIndicator — GAP-3: RTL dir propagation', () => {
  it('[GAP-3e] StepIndicator ol has dir="rtl" when dir prop is rtl', () => {
    render(<StepIndicator steps={STEPS} dir="rtl" />);
    const ol = document.querySelector('ol.usa-step-indicator__segments');
    expect(ol).toHaveAttribute('dir', 'rtl');
  });

  it('[GAP-3f] StepIndicator wrapper has dir="rtl" when dir prop is rtl', () => {
    render(<StepIndicator steps={STEPS} dir="rtl" />);
    const wrapper = document.querySelector('.usa-step-indicator');
    expect(wrapper).toHaveAttribute('dir', 'rtl');
  });

  it('[GAP-3g] StepIndicator has no dir attribute when dir is not specified (regression guard)', () => {
    render(<StepIndicator steps={STEPS} />);
    const wrapper = document.querySelector('.usa-step-indicator');
    expect(wrapper).not.toHaveAttribute('dir');
  });
});

// ---------------------------------------------------------------------------
// GAP-3h: ComboBox listbox and status live-region must carry dir="rtl" when
// the component is rendered in an RTL context. Without it, the listbox options
// render with incorrect text alignment (Arabic text pushed to left edge) and
// the AT reading order for the options is reversed relative to visual order.
//
// WCAG 1.3.2 Meaningful Sequence — Level A.
// ---------------------------------------------------------------------------

const FRUIT_OPTIONS: ComboOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
];

describe('ComboBox — GAP-3: RTL dir propagation', () => {
  function renderComboRTL() {
    return render(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <ComboBox label="Fruit" options={FRUIT_OPTIONS} value="" onChange={() => {}} dir="rtl" />
      </SfGpsDsUsGovProvider>
    );
  }

  it('[GAP-3h] ComboBox root form-group has dir="rtl" when dir prop is rtl', () => {
    renderComboRTL();
    const formGroup = document.querySelector('.usa-form-group');
    expect(formGroup).toHaveAttribute('dir', 'rtl');
  });

  it('[GAP-3i] ComboBox listbox has dir="rtl" when dir prop is rtl', () => {
    renderComboRTL();
    const listbox = screen.getByRole('listbox', { hidden: true });
    expect(listbox).toHaveAttribute('dir', 'rtl');
  });

  it('[GAP-3j] ComboBox without dir prop has no dir attribute on listbox (regression guard)', () => {
    render(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <ComboBox label="Fruit" options={FRUIT_OPTIONS} value="" onChange={() => {}} />
      </SfGpsDsUsGovProvider>
    );
    const listbox = screen.getByRole('listbox', { hidden: true });
    expect(listbox).not.toHaveAttribute('dir');
  });
});
