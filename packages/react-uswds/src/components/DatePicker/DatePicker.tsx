/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import {
  useState,
  useId,
  useMemo,
  useRef,
  useCallback,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
  type KeyboardEvent,
} from 'react';
import { useSfGpsDsUsGov } from '../../context/SfGpsDsUsGovContext';
import { useI18n } from '../../hooks/useI18n';

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
const YEAR_PAGE_SIZE = 12;

// ── Pure date helpers ─────────────────────────────────────────────────────────

function pad2(n: number): string {
  return n < 10 ? `0${n}` : `${n}`;
}

function toHumanLabel(d: Date, locale = 'en-US'): string {
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(d);
}

function toISO(d: Date): string {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function parseISO(s: string): Date | null {
  if (!s) return null;
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  if (isNaN(d.getTime())) return null;
  return d;
}

function toDisplay(d: Date): string {
  return `${pad2(d.getMonth() + 1)}/${pad2(d.getDate())}/${d.getFullYear()}`;
}

function parseDisplay(s: string): Date | null {
  if (!s) return null;
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  const d = new Date(+m[3], +m[1] - 1, +m[2]);
  if (isNaN(d.getTime())) return null;
  return d;
}

function sameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function todayDate(): Date {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

// ── Types ─────────────────────────────────────────────────────────────────────

interface CalendarDay {
  key: string;
  isoDate: string;
  label: string;
  humanLabel: string;
  isCurrentMonth: boolean;
  isSelected: boolean;
  isToday: boolean;
  isDisabled: boolean;
  isFocused: boolean;
}

interface CalendarWeek {
  key: string;
  days: CalendarDay[];
}

// ── Component ─────────────────────────────────────────────────────────────────

export interface DatePickerHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface DatePickerProps {
  fieldName?: string;
  label?: string;
  helpText?: string;
  minDate?: string;
  maxDate?: string;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  /** ISO YYYY-MM-DD */
  value?: string;
  onChange?: (value: string, display: string) => void;
  onBlur?: () => void;
}

export const DatePicker = forwardRef<DatePickerHandle, DatePickerProps>(
  function DatePicker(
    {
      fieldName = '',
      label = '',
      helpText = '',
      minDate = '',
      maxDate = '',
      required = false,
      disabled = false,
      invalid = false,
      value: valueProp = '',
      onChange,
      onBlur,
    },
    ref
  ) {
    const reactId = useId();
    const uid = reactId.replace(/:/g, '');
    const inputId = `${uid}-input`;
    const calendarId = `${uid}-calendar`;
    const hintId = `${uid}-hint`;
    const errorId = `${uid}-error`;
    const statusId = `${uid}-status`;

    const { t } = useI18n();
    const { userLocale: ctxLocale } = useSfGpsDsUsGov();
    const userLocale = ctxLocale ?? 'en-US';

    const daysShort: string[] = t('datepicker.days.short', { returnObjects: true }) as string[];
    const daysFull: string[] = t('datepicker.days.long', { returnObjects: true }) as string[];

    const localeMonthNames = useMemo(
      () =>
        Array.from({ length: 12 }, (_, i) =>
          new Intl.DateTimeFormat(userLocale, { month: 'long' }).format(
            new Date(2000, i, 1)
          )
        ),
      [userLocale]
    );

    const localePlaceholder = useMemo(() => {
      const parts = new Intl.DateTimeFormat(userLocale, {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric',
      }).formatToParts(new Date(2000, 0, 15));
      return parts
        .map((p) => {
          if (p.type === 'month') return 'mm';
          if (p.type === 'day') return 'dd';
          if (p.type === 'year') return 'yyyy';
          return p.value;
        })
        .join('');
    }, [userLocale]);

    const today = todayDate();
    const selectedDate = parseISO(valueProp);

    // 6-variable state machine
    const [inputDisplay, setInputDisplay] = useState<string>(
      selectedDate ? toDisplay(selectedDate) : ''
    );
    const [calendarOpen, setCalendarOpen] = useState(false);
    const [viewMonth, setViewMonth] = useState(
      selectedDate?.getMonth() ?? today.getMonth()
    );
    const [viewYear, setViewYear] = useState(
      selectedDate?.getFullYear() ?? today.getFullYear()
    );
    const [view, setView] = useState<'day' | 'month' | 'year'>('day');
    const [yearPageStart, setYearPageStart] = useState(
      today.getFullYear() - Math.floor(YEAR_PAGE_SIZE / 2)
    );
    const [errorMessage, setErrorMessage] = useState('');
    const [customValidity, setCustomValidityState] = useState('');

    const calendarRef = useRef<HTMLDivElement>(null);
    const toggleBtnRef = useRef<HTMLButtonElement>(null);

    // ── Date range checks ──────────────────────────────────────────────────────

    const minDateParsed = parseISO(minDate);
    const maxDateParsed = parseISO(maxDate);

    function isDateDisabled(d: Date): boolean {
      if (minDateParsed && d < minDateParsed) return true;
      if (maxDateParsed && d > maxDateParsed) return true;
      return false;
    }

    function isMonthDisabled(year: number, month: number): boolean {
      if (maxDateParsed && new Date(year, month, 1) > maxDateParsed)
        return true;
      if (minDateParsed && new Date(year, month + 1, 0) < minDateParsed)
        return true;
      return false;
    }

    function isYearDisabled(year: number): boolean {
      if (minDateParsed && year < minDateParsed.getFullYear()) return true;
      if (maxDateParsed && year > maxDateParsed.getFullYear()) return true;
      return false;
    }

    // ── Calendar grid builder ──────────────────────────────────────────────────

    function focusedDate(): Date {
      if (
        selectedDate &&
        selectedDate.getFullYear() === viewYear &&
        selectedDate.getMonth() === viewMonth
      ) {
        return selectedDate;
      }
      return new Date(viewYear, viewMonth, 1);
    }

    function buildWeeks(): CalendarWeek[] {
      const firstDay = new Date(viewYear, viewMonth, 1);
      const lastDay = new Date(viewYear, viewMonth + 1, 0);
      const focused = focusedDate();

      const start = new Date(firstDay);
      start.setDate(start.getDate() - start.getDay());

      const weeks: CalendarWeek[] = [];
      const current = new Date(start);

      while (current <= lastDay || current.getDay() !== 0) {
        const weekDays: CalendarDay[] = [];
        for (let d = 0; d < 7; d++) {
          const c = new Date(current);
          const iso = toISO(c);
          const isCurrentMonth = c.getMonth() === viewMonth;
          weekDays.push({
            key: iso,
            isoDate: iso,
            label: String(c.getDate()),
            humanLabel: toHumanLabel(c, userLocale),
            isCurrentMonth,
            isSelected: selectedDate ? sameDay(c, selectedDate) : false,
            isToday: sameDay(c, today),
            isDisabled: isDateDisabled(c),
            isFocused: sameDay(c, focused) && isCurrentMonth,
          });
          current.setDate(current.getDate() + 1);
        }
        weeks.push({ key: `week-${weeks.length}`, days: weekDays });
        if (current > lastDay) break;
      }
      return weeks;
    }

    // ── Commit / clear ─────────────────────────────────────────────────────────

    function commitDate(d: Date) {
      setInputDisplay(toDisplay(d));
      onChange?.(toISO(d), toDisplay(d));
    }

    function clearDate() {
      setInputDisplay('');
      onChange?.('', '');
    }

    // ── Navigation helpers ─────────────────────────────────────────────────────

    function prevMonth() {
      if (viewMonth === 0) {
        setViewMonth(11);
        setViewYear((y) => y - 1);
      } else {
        setViewMonth((m) => m - 1);
      }
    }

    function nextMonth() {
      if (viewMonth === 11) {
        setViewMonth(0);
        setViewYear((y) => y + 1);
      } else {
        setViewMonth((m) => m + 1);
      }
    }

    // ── Focus management after arrow nav ──────────────────────────────────────

    const focusDay = useCallback((isoDate: string) => {
      // queueMicrotask runs before the LWS scheduler boundary — consistent with
      // Modal and SidePanel. Promise.resolve().then() goes through the LWS
      // Promise proxy which may defer to a later scheduler checkpoint.
      queueMicrotask(() => {
        const btn = calendarRef.current?.querySelector(
          `[data-date="${isoDate}"]`
        ) as HTMLButtonElement | null;
        btn?.focus();
      });
    }, []);

    // ── Validation API ─────────────────────────────────────────────────────────

    useImperativeHandle(ref, () => ({
      checkValidity() {
        return !required || !!valueProp;
      },
      reportValidity() {
        const valid = !required || !!valueProp;
        setErrorMessage(valid ? '' : customValidity || t('validation.required'));
        return valid;
      },
      setCustomValidity(message: string) {
        setCustomValidityState(message);
      },
    }));

    // ── Event handlers ─────────────────────────────────────────────────────────

    function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
      setInputDisplay(event.target.value);
    }

    function handleInputBlur() {
      const parsed = parseDisplay(inputDisplay);
      if (parsed && !isDateDisabled(parsed)) {
        commitDate(parsed);
      } else if (!inputDisplay) {
        clearDate();
      } else {
        setInputDisplay(selectedDate ? toDisplay(selectedDate) : '');
      }
      onBlur?.();
    }

    function handleToggleCalendar() {
      if (calendarOpen) {
        setCalendarOpen(false);
        // Return focus to the toggle button when the calendar closes so the
        // user's position in the document is preserved (WCAG 2.4.3).
        queueMicrotask(() => toggleBtnRef.current?.focus());
      } else {
        setCalendarOpen(true);
        setView('day');
        if (selectedDate) {
          setViewMonth(selectedDate.getMonth());
          setViewYear(selectedDate.getFullYear());
        }
        // Move focus into the calendar dialog on open (APG dialog / WCAG 2.4.3).
        queueMicrotask(() => {
          const first = calendarRef.current?.querySelector<HTMLElement>(FOCUSABLE);
          first?.focus();
        });
      }
    }

    function handleDayClick(isoDate: string) {
      const d = parseISO(isoDate);
      if (!d || isDateDisabled(d)) return;
      commitDate(d);
      setCalendarOpen(false);
      // Return focus to the toggle button so keyboard/AT users land at a known
      // position after selection (WCAG 2.4.3). All other close paths already do
      // this; the click path was the only one missing it.
      queueMicrotask(() => toggleBtnRef.current?.focus());
    }

    function handleDayKeydown(
      event: KeyboardEvent<HTMLButtonElement>,
      isoDate: string
    ) {
      const current = parseISO(isoDate);
      if (!current) return;

      let next: Date | null;

      switch (event.key) {
        case 'ArrowRight':
          event.preventDefault();
          next = new Date(current);
          next.setDate(next.getDate() + 1);
          break;
        case 'ArrowLeft':
          event.preventDefault();
          next = new Date(current);
          next.setDate(next.getDate() - 1);
          break;
        case 'ArrowDown':
          event.preventDefault();
          next = new Date(current);
          next.setDate(next.getDate() + 7);
          break;
        case 'ArrowUp':
          event.preventDefault();
          next = new Date(current);
          next.setDate(next.getDate() - 7);
          break;
        case 'Home':
          event.preventDefault();
          next = new Date(current);
          next.setDate(1);
          break;
        case 'End':
          event.preventDefault();
          next = new Date(current.getFullYear(), current.getMonth() + 1, 0);
          break;
        case 'PageUp':
          event.preventDefault();
          prevMonth();
          return;
        case 'PageDown':
          event.preventDefault();
          nextMonth();
          return;
        case 'Enter':
        case ' ':
          event.preventDefault();
          if (!isDateDisabled(current)) {
            commitDate(current);
            setCalendarOpen(false);
            queueMicrotask(() => toggleBtnRef.current?.focus());
          }
          return;
        case 'Escape':
          event.preventDefault();
          setCalendarOpen(false);
          return;
        default:
          return;
      }

      if (next) {
        if (next.getMonth() !== viewMonth || next.getFullYear() !== viewYear) {
          setViewMonth(next.getMonth());
          setViewYear(next.getFullYear());
        }
        focusDay(toISO(next));
      }
    }

    function handleCalendarKeydown(event: KeyboardEvent<HTMLDivElement>) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setCalendarOpen(false);
        queueMicrotask(() => toggleBtnRef.current?.focus());
        return;
      }
      if (event.key !== 'Tab') return;
      const calendar = calendarRef.current;
      if (!calendar) return;
      // Exclude tabindex="-1" elements — they are not in the Tab order.
      // The global FOCUSABLE constant includes button:not([disabled]) which also
      // matches day/month/year buttons that are intentionally removed from Tab
      // order via tabIndex={-1}. Using a tighter selector ensures the boundary
      // detection is based on actual Tab-reachable elements only.
      const TAB_REACHABLE =
        'a[href]:not([tabindex="-1"]),button:not([disabled]):not([tabindex="-1"]),input:not([disabled]):not([tabindex="-1"]),select:not([disabled]):not([tabindex="-1"]),textarea:not([disabled]):not([tabindex="-1"]),[tabindex]:not([tabindex="-1"])';
      const focusable = Array.from(calendar.querySelectorAll<HTMLElement>(TAB_REACHABLE));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = event.target as HTMLElement;
      if (event.shiftKey) {
        if (current === first) {
          event.preventDefault();
          last.focus();
        }
      } else {
        if (current === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    function handleMonthClick(idx: number) {
      if (isMonthDisabled(viewYear, idx)) return;
      setViewMonth(idx);
      setView('day');
    }

    function handleYearClick(year: number) {
      if (isYearDisabled(year)) return;
      setViewYear(year);
      setView('month');
    }

    // ── Computed display values ────────────────────────────────────────────────

    const calendarClass = 'usa-date-picker__calendar';

    const monthYearHeading = `${localeMonthNames[viewMonth]} ${viewYear}`;
    const statusText = calendarOpen && view === 'day' ? monthYearHeading : '';

    const hasError = !!(errorMessage || invalid);
    const inputClass = ['usa-input', hasError ? 'usa-input--error' : '']
      .filter(Boolean)
      .join(' ');

    const ariaDescribedBy =
      [helpText ? hintId : '', errorMessage ? errorId : '']
        .filter(Boolean)
        .join(' ') || undefined;

    const prevMonthDisabled = isMonthDisabled(
      viewMonth === 0 ? viewYear - 1 : viewYear,
      viewMonth === 0 ? 11 : viewMonth - 1
    );
    const nextMonthDisabled = isMonthDisabled(
      viewMonth === 11 ? viewYear + 1 : viewYear,
      viewMonth === 11 ? 0 : viewMonth + 1
    );

    const weeks = useMemo(
      () => (calendarOpen && view === 'day' ? buildWeeks() : []),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [calendarOpen, view, viewYear, viewMonth, selectedDate, minDate, maxDate, userLocale]
    );

    const yearCells = useMemo(
      () =>
        Array.from({ length: YEAR_PAGE_SIZE }, (_, i) => {
          const year = yearPageStart + i;
          return {
            year,
            isSelected: selectedDate
              ? selectedDate.getFullYear() === year
              : viewYear === year,
            isDisabled: isYearDisabled(year),
            isFocused: viewYear === year,
          };
        }),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [yearPageStart, selectedDate, viewYear, minDate, maxDate]
    );

    const monthCells = useMemo(
      () =>
        localeMonthNames.map((name, idx) => ({
          idx,
          label: name,
          isSelected: selectedDate
            ? selectedDate.getMonth() === idx &&
              selectedDate.getFullYear() === viewYear
            : viewMonth === idx,
          isDisabled: isMonthDisabled(viewYear, idx),
          isFocused: viewMonth === idx,
        })),
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [localeMonthNames, selectedDate, viewYear, viewMonth, minDate, maxDate]
    );

    // ── Render ─────────────────────────────────────────────────────────────────

    return (
      <div className="usa-form-group">
        {label && (
          <label className="usa-label" htmlFor={inputId}>
            {label}
          </label>
        )}
        {helpText && (
          <div className="usa-hint" id={hintId}>
            {helpText}
          </div>
        )}
        {errorMessage && (
          <span className="usa-error-message" id={errorId} role="alert">
            {errorMessage}
          </span>
        )}

        <div className="usa-date-picker">
          {/* Hidden input for form submission with ISO value */}
          <input type="hidden" name={fieldName} value={valueProp} />

          {/* Visible text input (MM/DD/YYYY) */}
          <input
            id={inputId}
            className={inputClass}
            type="text"
            placeholder={localePlaceholder}
            disabled={disabled}
            required={required}
            aria-required={required ? 'true' : undefined}
            aria-describedby={ariaDescribedBy}
            aria-invalid={hasError ? 'true' : 'false'}
            value={inputDisplay}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
          />

          {/* Calendar toggle button */}
          <button
            ref={toggleBtnRef}
            type="button"
            className="usa-date-picker__button"
            aria-label={t('datepicker.toggleCalendar', { date: valueProp || t('datepicker.ariaNotSet') })}
            aria-expanded={calendarOpen ? 'true' : 'false'}
            aria-controls={calendarId}
            aria-haspopup="dialog"
            disabled={disabled}
            onClick={handleToggleCalendar}
          >
            <span className="usa-sr-only">{t('datepicker.calendar')}</span>
          </button>

          {/* Calendar panel */}
          <div
            id={calendarId}
            ref={calendarRef}
            className={calendarClass}
            hidden={!calendarOpen}
            role="application"
            aria-label={`${label || 'Date'} calendar`}
            onKeyDown={handleCalendarKeydown}
          >
            {/* Polite live region — always in DOM */}
            <div
              id={statusId}
              className="usa-sr-only"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              {statusText}
            </div>

            {/* ── Day view ─────────────────────────────────────── */}
            {view === 'day' && (
              <div className="usa-date-picker__calendar__date-picker">
                <div className="usa-date-picker__calendar__row">
                  <div className="usa-date-picker__calendar__cell usa-date-picker__calendar__cell--center-items">
                    <button
                      type="button"
                      className="usa-date-picker__calendar__previous-year"
                      aria-label={t('datepicker.navBackYear')}
                      onClick={() => setViewYear((y) => y - 1)}
                    >
                      &lt;&lt;
                    </button>
                    <button
                      type="button"
                      className="usa-date-picker__calendar__previous-month"
                      aria-label={t('datepicker.navBackMonth')}
                      disabled={prevMonthDisabled}
                      onClick={prevMonth}
                    >
                      &lt;
                    </button>
                  </div>

                  <div className="usa-date-picker__calendar__cell usa-date-picker__calendar__month-label">
                    <button
                      type="button"
                      className="usa-date-picker__calendar__month-selection"
                      aria-label={t('datepicker.navSelectMonthBtn', { month: localeMonthNames[viewMonth] })}
                      onClick={() => setView('month')}
                    >
                      {localeMonthNames[viewMonth]}
                    </button>
                    <button
                      type="button"
                      className="usa-date-picker__calendar__year-selection"
                      aria-label={t('datepicker.navSelectYearBtn', { year: String(viewYear) })}
                      onClick={() => {
                        setYearPageStart(
                          viewYear - Math.floor(YEAR_PAGE_SIZE / 2)
                        );
                        setView('year');
                      }}
                    >
                      {viewYear}
                    </button>
                  </div>

                  <div className="usa-date-picker__calendar__cell usa-date-picker__calendar__cell--center-items">
                    <button
                      type="button"
                      className="usa-date-picker__calendar__next-month"
                      aria-label={t('datepicker.navForwardMonth')}
                      disabled={nextMonthDisabled}
                      onClick={nextMonth}
                    >
                      &gt;
                    </button>
                    <button
                      type="button"
                      className="usa-date-picker__calendar__next-year"
                      aria-label={t('datepicker.navForwardYear')}
                      onClick={() => setViewYear((y) => y + 1)}
                    >
                      &gt;&gt;
                    </button>
                  </div>
                </div>

                <table
                  className="usa-date-picker__calendar__table"
                  role="grid"
                  aria-label={monthYearHeading}
                >
                  <thead>
                    <tr>
                      {daysShort.map((d, i) => (
                        <th
                          key={d}
                          scope="col"
                          aria-label={daysFull[i]}
                          className="usa-date-picker__calendar__day-of-week"
                        >
                          {d}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {weeks.map((week) => (
                      <tr key={week.key}>
                        {week.days.map((day) => (
                          <td
                            key={day.key}
                            role="gridcell"
                            aria-selected={day.isSelected ? 'true' : 'false'}
                            className={[
                              'usa-date-picker__calendar__date',
                              day.isCurrentMonth
                                ? 'usa-date-picker__calendar__date--current-month'
                                : '',
                              day.isSelected
                                ? 'usa-date-picker__calendar__date--selected'
                                : '',
                              day.isToday
                                ? 'usa-date-picker__calendar__date--today'
                                : '',
                              day.isDisabled
                                ? 'usa-date-picker__calendar__date--disabled'
                                : '',
                              day.isFocused
                                ? 'usa-date-picker__calendar__date--focused'
                                : '',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                          >
                            <button
                              type="button"
                              tabIndex={
                                day.isFocused && day.isCurrentMonth ? 0 : -1
                              }
                              aria-label={day.humanLabel}
                              data-date={day.isoDate}
                              disabled={day.isDisabled}
                              onClick={() => handleDayClick(day.isoDate)}
                              onKeyDown={(e) =>
                                handleDayKeydown(e, day.isoDate)
                              }
                            >
                              {day.label}
                            </button>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* ── Month view ───────────────────────────────────── */}
            {view === 'month' && (
              <div className="usa-date-picker__calendar__month-picker">
                <table
                  className="usa-date-picker__calendar__table"
                  role="grid"
                  aria-label={t('datepicker.monthGridLabel')}
                >
                  <tbody>
                    {Array.from({ length: 4 }, (_, row) => (
                      <tr key={row}>
                        {monthCells.slice(row * 3, row * 3 + 3).map((mc) => (
                          <td key={mc.idx} role="gridcell" aria-selected={mc.isSelected ? 'true' : 'false'}>
                            <button
                              type="button"
                              tabIndex={mc.isFocused ? 0 : -1}
                              disabled={mc.isDisabled}
                              className={[
                                'usa-date-picker__calendar__month',
                                mc.isSelected
                                  ? 'usa-date-picker__calendar__month--selected'
                                  : '',
                                mc.isFocused
                                  ? 'usa-date-picker__calendar__month--focused'
                                  : '',
                              ]
                                .filter(Boolean)
                                .join(' ')}
                              onClick={() => handleMonthClick(mc.idx)}
                            >
                              {mc.label}
                            </button>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* ── Year view ────────────────────────────────────── */}
            {view === 'year' && (
              <div className="usa-date-picker__calendar__year-picker">
                <div className="usa-date-picker__calendar__row">
                  <button
                    type="button"
                    className="usa-date-picker__calendar__previous-year-chunk"
                    aria-label={t('datepicker.navBackYears')}
                    onClick={() => setYearPageStart((s) => s - YEAR_PAGE_SIZE)}
                  >
                    &lt;
                  </button>
                  <span className="usa-date-picker__calendar__year-range">
                    {yearPageStart}–{yearPageStart + YEAR_PAGE_SIZE - 1}
                  </span>
                  <button
                    type="button"
                    className="usa-date-picker__calendar__next-year-chunk"
                    aria-label={t('datepicker.navForwardYears')}
                    onClick={() => setYearPageStart((s) => s + YEAR_PAGE_SIZE)}
                  >
                    &gt;
                  </button>
                </div>
                <table
                  className="usa-date-picker__calendar__table"
                  role="grid"
                  aria-label={t('datepicker.yearGridLabel')}
                >
                  <tbody>
                    {Array.from({ length: 4 }, (_, row) => (
                      <tr key={row}>
                        {yearCells.slice(row * 3, row * 3 + 3).map((yc) => (
                          <td key={yc.year} role="gridcell" aria-selected={yc.isSelected ? 'true' : 'false'}>
                            <button
                              type="button"
                              tabIndex={yc.isFocused ? 0 : -1}
                              disabled={yc.isDisabled}
                              className={[
                                'usa-date-picker__calendar__year',
                                yc.isSelected
                                  ? 'usa-date-picker__calendar__year--selected'
                                  : '',
                                yc.isFocused
                                  ? 'usa-date-picker__calendar__year--focused'
                                  : '',
                              ]
                                .filter(Boolean)
                                .join(' ')}
                              onClick={() => handleYearClick(yc.year)}
                            >
                              {yc.year}
                            </button>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
);
