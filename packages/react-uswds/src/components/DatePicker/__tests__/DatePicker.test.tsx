/// <reference types="@testing-library/jest-dom" />
/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import React, { createRef } from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { DatePicker, type DatePickerHandle } from '../DatePicker';
import { SfGpsDsUsGovProvider } from '../../../context/SfGpsDsUsGovContext';

function renderWithProvider(ui: React.ReactElement) {
  return render(
    <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
      {ui}
    </SfGpsDsUsGovProvider>
  );
}

describe('DatePicker', () => {
  it('renders without crashing with minimal props', () => {
    renderWithProvider(<DatePicker />);
    expect(screen.getByPlaceholderText('mm/dd/yyyy')).toBeInTheDocument();
  });

  it('renders label text and links it to the input via htmlFor/id', () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const label = screen.getByText('Birth date');
    const input = screen.getByPlaceholderText('mm/dd/yyyy');
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute('for', input.id);
  });

  it('renders helpText', () => {
    renderWithProvider(
      <DatePicker
        label="Birth date"
        helpText="Enter your date of birth"
        value=""
        onChange={() => {}}
      />
    );
    expect(screen.getByText('Enter your date of birth')).toBeInTheDocument();
  });

  it('calendar is hidden by default', () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const calendar = document.querySelector('.usa-date-picker__calendar');
    expect(calendar).toHaveAttribute('hidden');
  });

  it('calendar opens when the toggle button is clicked', () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const toggleBtn = screen.getByRole('button', { name: /toggle calendar/i });
    fireEvent.click(toggleBtn);
    const calendar = document.querySelector('.usa-date-picker__calendar');
    expect(calendar).not.toHaveAttribute('hidden');
  });

  it('calendar closes when toggle button is clicked a second time', () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const toggleBtn = screen.getByRole('button', { name: /toggle calendar/i });
    fireEvent.click(toggleBtn);
    fireEvent.click(toggleBtn);
    const calendar = document.querySelector('.usa-date-picker__calendar');
    expect(calendar).toHaveAttribute('hidden');
  });

  it('selecting a date fires onChange with ISO YYYY-MM-DD string', () => {
    const handleChange = vi.fn();
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={handleChange} />
    );
    // Open calendar
    fireEvent.click(screen.getByRole('button', { name: /toggle calendar/i }));
    // Click on the 15th — it must be present in the current month view
    const dayBtn = screen.getByRole('button', { name: /\b15\b/ });
    fireEvent.click(dayBtn);
    // Should fire with ISO date for the 15th
    expect(handleChange).toHaveBeenCalledWith(
      expect.stringMatching(/^\d{4}-\d{2}-15$/),
      expect.stringMatching(/^\d{2}\/15\/\d{4}$/)
    );
  });

  it('controlled value displays in the text input in MM/DD/YYYY format', () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="2026-06-15" onChange={() => {}} />
    );
    expect(screen.getByPlaceholderText('mm/dd/yyyy')).toHaveValue('06/15/2026');
  });

  it('reportValidity returns false and shows error when required and empty', () => {
    const ref = createRef<DatePickerHandle>();
    renderWithProvider(
      <DatePicker
        ref={ref}
        required
        label="Birth date"
        value=""
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(false);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('reportValidity returns true when required and value present', () => {
    const ref = createRef<DatePickerHandle>();
    renderWithProvider(
      <DatePicker
        ref={ref}
        required
        label="Birth date"
        value="2026-06-15"
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.reportValidity();
    });
    expect(result).toBe(true);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('setCustomValidity followed by reportValidity shows custom message', () => {
    const ref = createRef<DatePickerHandle>();
    renderWithProvider(
      <DatePicker
        ref={ref}
        required
        label="Birth date"
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.setCustomValidity('Please select a date');
    });
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByRole('alert')).toHaveTextContent('Please select a date');
  });

  it('checkValidity returns false when required and empty', () => {
    const ref = createRef<DatePickerHandle>();
    renderWithProvider(
      <DatePicker
        ref={ref}
        required
        label="Birth date"
        value=""
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(false);
  });

  it('checkValidity returns true when required and value present', () => {
    const ref = createRef<DatePickerHandle>();
    renderWithProvider(
      <DatePicker
        ref={ref}
        required
        label="Birth date"
        value="2026-06-15"
        onChange={() => {}}
      />
    );
    let result: boolean | undefined;
    act(() => {
      result = ref.current!.checkValidity();
    });
    expect(result).toBe(true);
  });

  it('disabled prop makes the text input and toggle button disabled', () => {
    renderWithProvider(
      <DatePicker label="Birth date" disabled value="" onChange={() => {}} />
    );
    expect(screen.getByPlaceholderText('mm/dd/yyyy')).toBeDisabled();
    expect(
      screen.getByRole('button', { name: /toggle calendar/i })
    ).toBeDisabled();
  });

  it('shows aria-invalid=true when in error state', () => {
    const ref = createRef<DatePickerHandle>();
    renderWithProvider(
      <DatePicker
        ref={ref}
        required
        label="Birth date"
        value=""
        onChange={() => {}}
      />
    );
    act(() => {
      ref.current!.reportValidity();
    });
    expect(screen.getByPlaceholderText('mm/dd/yyyy')).toHaveAttribute(
      'aria-invalid',
      'true'
    );
  });

  it('has no axe accessibility violations', async () => {
    const { container } = renderWithProvider(
      <DatePicker label="Birth date" value="2026-06-15" onChange={() => {}} />
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  // ── Calendar dialog focus management (WCAG 2.4.3 / APG dialog) ──────────
  // The calendar uses role="dialog" + aria-modal="true". The APG dialog pattern
  // requires: (a) focus moves inside the dialog on open, (b) focus returns to
  // the trigger on close, (c) Tab is trapped inside while open.

  it('[WCAG 2.4.3] focus moves into the calendar when it opens', async () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const toggle = screen.getByRole('button', { name: /toggle calendar/i });
    await act(async () => {
      fireEvent.click(toggle);
    });
    const calendar = document.querySelector('.usa-date-picker__calendar')!;
    expect(calendar.contains(document.activeElement)).toBe(true);
  });

  it('[WCAG 2.4.3] focus returns to the toggle button when calendar closes via toggle click', async () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const toggle = screen.getByRole('button', { name: /toggle calendar/i });
    await act(async () => { fireEvent.click(toggle); }); // open
    await act(async () => { fireEvent.click(toggle); }); // close
    expect(document.activeElement).toBe(toggle);
  });

  it('[WCAG 2.4.3] focus returns to the toggle button when calendar closes via Escape', async () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const toggle = screen.getByRole('button', { name: /toggle calendar/i });
    await act(async () => { fireEvent.click(toggle); });
    const calendar = document.querySelector('.usa-date-picker__calendar')!;
    await act(async () => {
      fireEvent.keyDown(calendar, { key: 'Escape' });
    });
    expect(document.activeElement).toBe(toggle);
  });

  it('[WCAG 2.1.2] Tab from last focusable element wraps to first (focus trap)', async () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const toggle = screen.getByRole('button', { name: /toggle calendar/i });
    await act(async () => { fireEvent.click(toggle); });
    const calendar = document.querySelector<HTMLDivElement>('.usa-date-picker__calendar')!;
    const TAB_REACHABLE = 'a[href]:not([tabindex="-1"]),button:not([disabled]):not([tabindex="-1"]),input:not([disabled]):not([tabindex="-1"]),select:not([disabled]):not([tabindex="-1"]),textarea:not([disabled]):not([tabindex="-1"]),[tabindex]:not([tabindex="-1"])';
    const focusable = Array.from(calendar.querySelectorAll<HTMLElement>(TAB_REACHABLE));
    const last = focusable[focusable.length - 1];
    last.focus();
    // Fire keydown from the focused element so event.target matches last — it
    // bubbles up to the calendar div's onKeyDown handler.
    fireEvent.keyDown(last, { key: 'Tab', shiftKey: false, bubbles: true });
    expect(document.activeElement).toBe(focusable[0]);
  });

  it('[WCAG 2.1.2] Shift+Tab from first focusable element wraps to last (focus trap)', async () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const toggle = screen.getByRole('button', { name: /toggle calendar/i });
    await act(async () => { fireEvent.click(toggle); });
    const calendar = document.querySelector<HTMLDivElement>('.usa-date-picker__calendar')!;
    const TAB_REACHABLE = 'a[href]:not([tabindex="-1"]),button:not([disabled]):not([tabindex="-1"]),input:not([disabled]):not([tabindex="-1"]),select:not([disabled]):not([tabindex="-1"]),textarea:not([disabled]):not([tabindex="-1"]),[tabindex]:not([tabindex="-1"])';
    const focusable = Array.from(calendar.querySelectorAll<HTMLElement>(TAB_REACHABLE));
    const first = focusable[0];
    first.focus();
    // Fire from the focused element so event.target matches first.
    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true, bubbles: true });
    expect(document.activeElement).toBe(focusable[focusable.length - 1]);
  });

  // ── SC 2.4.6: day-of-week column headers must use full day names ───────────
  it('[A11Y-3] day-of-week column headers have full day names as aria-label', () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    fireEvent.click(screen.getByRole('button', { name: /toggle calendar/i }));
    const fullDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const headers = document.querySelectorAll('.usa-date-picker__calendar__day-of-week');
    expect(headers).toHaveLength(7);
    headers.forEach((th, i) => {
      expect(th).toHaveAttribute('aria-label', fullDays[i]);
    });
  });

  // ── USWDS B1-1: calendar must use role="application" ──────────────────────
  // role="application" tells AT to pass all keystrokes to the app rather than
  // intercepting them with virtual cursor navigation. role="dialog" is wrong
  // and breaks arrow-key date selection in screen reader browse mode.
  // Ref: packages/usa-date-picker/src/index.js line 937

  it('[B1-1] open calendar panel has role="application", not role="dialog"', async () => {
    renderWithProvider(<DatePicker label="Birth date" value="" onChange={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /toggle calendar/i }));
    const calendar = document.querySelector('.usa-date-picker__calendar');
    expect(calendar).toHaveAttribute('role', 'application');
    expect(calendar).not.toHaveAttribute('role', 'dialog');
  });

  // ── SC 4.1.2(iii) A11Y-1: toggle button must have aria-haspopup="dialog" ───
  // aria-haspopup="true" maps to "menu" per WAI-ARIA, which misleads AT users
  // into expecting a menu widget. The calendar uses role="application" and
  // behaves as a modal-like picker — the correct value is "dialog".
  // WCAG SC 4.1.2 (Value) — Level A.

  it('[A11Y-1] toggle button has aria-haspopup="dialog" (not "true"/"menu")', () => {
    renderWithProvider(<DatePicker label="Birth date" value="" onChange={() => {}} />);
    const toggleBtn = screen.getByRole('button', { name: /toggle calendar/i });
    expect(toggleBtn).toHaveAttribute('aria-haspopup', 'dialog');
  });

  // ── SC 4.1.2(iii) A11Y-2a: month picker gridcells must carry aria-selected ─
  // Inside role="grid", selection state is conveyed via aria-selected on the
  // gridcell, not aria-pressed on a child button. AT announces "selected" for
  // the current month when aria-selected is on the gridcell element.
  // WCAG SC 4.1.2 (Value) — Level A.

  it('[A11Y-2a] month picker gridcells carry aria-selected, not button aria-pressed', () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="2026-06-15" onChange={() => {}} />
    );
    fireEvent.click(screen.getByRole('button', { name: /toggle calendar/i }));
    fireEvent.click(screen.getByRole('button', { name: /click to select month/i }));
    const gridcells = document.querySelectorAll(
      '.usa-date-picker__calendar__month-picker [role="gridcell"]'
    );
    expect(gridcells.length).toBeGreaterThan(0);
    gridcells.forEach((cell) => {
      expect(cell).toHaveAttribute('aria-selected');
    });
    const buttons = document.querySelectorAll(
      '.usa-date-picker__calendar__month-picker [role="gridcell"] button'
    );
    buttons.forEach((btn) => {
      expect(btn).not.toHaveAttribute('aria-pressed');
    });
  });

  // ── SC 4.1.2(iii) A11Y-2b: year picker gridcells must carry aria-selected ──
  // Same reasoning as A11Y-2a. The year picker also uses role="grid" and the
  // selection state must be on the gridcell, not the child button.
  // WCAG SC 4.1.2 (Value) — Level A.

  it('[A11Y-2b] year picker gridcells carry aria-selected, not button aria-pressed', () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="2026-06-15" onChange={() => {}} />
    );
    fireEvent.click(screen.getByRole('button', { name: /toggle calendar/i }));
    fireEvent.click(screen.getByRole('button', { name: /click to select year/i }));
    const gridcells = document.querySelectorAll(
      '.usa-date-picker__calendar__year-picker [role="gridcell"]'
    );
    expect(gridcells.length).toBeGreaterThan(0);
    gridcells.forEach((cell) => {
      expect(cell).toHaveAttribute('aria-selected');
    });
    const buttons = document.querySelectorAll(
      '.usa-date-picker__calendar__year-picker [role="gridcell"] button'
    );
    buttons.forEach((btn) => {
      expect(btn).not.toHaveAttribute('aria-pressed');
    });
  });

  // ── USWDS B1-3: day view must have previous-year and next-year buttons ─────
  // USWDS renders 5 nav buttons in the day-view header: prev-year, prev-month,
  // month/year labels, next-month, next-year. Omitting year buttons forces
  // users to click month-by-month for large date ranges.
  // Ref: packages/usa-date-picker/src/index.js lines 1127-1166

  it('[B1-3] day view renders a previous-year navigation button', async () => {
    renderWithProvider(<DatePicker label="Birth date" value="" onChange={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /toggle calendar/i }));
    expect(
      document.querySelector('.usa-date-picker__calendar__previous-year')
    ).toBeInTheDocument();
  });

  it('[B1-3] day view renders a next-year navigation button', async () => {
    renderWithProvider(<DatePicker label="Birth date" value="" onChange={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /toggle calendar/i }));
    expect(
      document.querySelector('.usa-date-picker__calendar__next-year')
    ).toBeInTheDocument();
  });

  // ── [FRAC-2B] DatePicker date selection via click does not return focus ──────
  // handleDayClick calls setCalendarOpen(false) but never calls
  // queueMicrotask(() => toggleBtnRef.current?.focus()). Every other close path
  // (toggle click, Escape) does call this. The omission means focus lands on
  // <body> after a mouse click selects a date — WCAG 2.4.3 violation.
  //
  // These tests FAIL before the fix (focus is at <body>) and PASS after.

  it('[FRAC-2B] focus returns to the toggle button after clicking a day to select it', async () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const toggle = screen.getByRole('button', { name: /toggle calendar/i });
    await act(async () => { fireEvent.click(toggle); });

    const dayBtn = screen.getByRole('button', { name: /\b15\b/ });
    await act(async () => { fireEvent.click(dayBtn); });

    // Without the fix: document.activeElement === document.body
    // With the fix: document.activeElement === toggle
    expect(document.activeElement).toBe(toggle);
  });

  it('[FRAC-2B] focus returns to the toggle button after pressing Enter to select a day', async () => {
    renderWithProvider(
      <DatePicker label="Birth date" value="" onChange={() => {}} />
    );
    const toggle = screen.getByRole('button', { name: /toggle calendar/i });
    await act(async () => { fireEvent.click(toggle); });

    const dayBtn = screen.getByRole('button', { name: /\b15\b/ });
    dayBtn.focus();
    await act(async () => {
      fireEvent.keyDown(dayBtn, { key: 'Enter', bubbles: true });
    });

    expect(document.activeElement).toBe(toggle);
  });

  // ── [SC-3.3.2] aria-required ──────────────────────────────────────────────
  it('[SC-3.3.2] sets aria-required="true" on the text input when required=true', () => {
    renderWithProvider(
      <DatePicker label="Start date" fieldName="start" value="" onChange={() => {}} required />
    );
    const input = document.querySelector('input[type="text"]');
    expect(input).toHaveAttribute('aria-required', 'true');
  });

  it('[SC-3.3.2] does not set aria-required when required is false', () => {
    renderWithProvider(
      <DatePicker label="Start date" fieldName="start" value="" onChange={() => {}} />
    );
    const input = document.querySelector('input[type="text"]');
    expect(input).not.toHaveAttribute('aria-required');
  });
});

// ── Memoization / performance ─────────────────────────────────────────────────
// localeMonthNames creates 12 Intl.DateTimeFormat instances per call.
// localePlaceholder creates 1 more. Without useMemo these run on every render.
// buildWeeks runs an O(42) loop. Without useMemo they all execute on every
// keystroke in the text input.
//
// These tests verify the behavioral consequence: computed results are stable
// (same reference / same output) across renders where the governing dep (locale,
// calendar state) has not changed.
describe('DatePicker — memoization', () => {
  // localeMonthNames calls new Intl.DateTimeFormat(locale, {month:'long'}) 12 times per invocation.
  // Without useMemo this runs on every render. We verify memoization by replacing
  // globalThis.Intl.DateTimeFormat with a spy class and counting constructor calls.
  it('localeMonthNames: Intl.DateTimeFormat is NOT instantiated on unrelated re-renders', () => {
    const OriginalDTF = Intl.DateTimeFormat;
    let constructorCallCount = 0;

    class SpyDTF extends OriginalDTF {
      constructor(...args: ConstructorParameters<typeof Intl.DateTimeFormat>) {
        constructorCallCount++;
        super(...args);
      }
    }
    // @ts-expect-error replacing global for test
    globalThis.Intl = { ...Intl, DateTimeFormat: SpyDTF };

    const { rerender } = renderWithProvider(
      <DatePicker label="Date" value="" onChange={() => {}} />
    );

    // Reset count after initial render so memo is already populated
    constructorCallCount = 0;

    // Force a re-render with an unrelated prop change — locale unchanged
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <DatePicker label="Date" value="" onChange={() => {}} helpText="Changed" />
      </SfGpsDsUsGovProvider>
    );

    // Restore before assertion so test failure doesn't leak
    // @ts-expect-error restoring global
    globalThis.Intl = { ...Intl, DateTimeFormat: OriginalDTF };

    // Without useMemo([userLocale]): DTF is instantiated 12+ times per render
    // With useMemo([userLocale]):    DTF is instantiated 0 times (locale unchanged)
    expect(constructorCallCount).toBe(0);
  });

  it('buildWeeks: calendar day count is stable across unrelated re-renders', () => {
    // buildWeeks generates up to 42 Date objects per render. Verify the calendar
    // grid remains intact after a prop change that should not alter calendar state.
    const { container, rerender } = renderWithProvider(
      <DatePicker label="Date" value="2025-03-15" onChange={() => {}} />
    );
    const toggle = screen.getByRole('button', { name: /toggle calendar/i });
    fireEvent.click(toggle);

    const daysBefore = container.querySelectorAll('.usa-date-picker__calendar__date').length;
    expect(daysBefore).toBeGreaterThan(0); // Sanity: calendar rendered cells

    // Change helpText — unrelated to calendar state
    rerender(
      <SfGpsDsUsGovProvider assetsBasePath="/test-assets">
        <DatePicker label="Date" value="2025-03-15" onChange={() => {}} helpText="Hint" />
      </SfGpsDsUsGovProvider>
    );

    const daysAfter = container.querySelectorAll('.usa-date-picker__calendar__date').length;
    expect(daysAfter).toBe(daysBefore);
  });
});
