/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import {
  useState,
  useId,
  useMemo,
  useRef,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
  type KeyboardEvent,
  type FocusEvent,
} from 'react';
import { useI18n } from '../../hooks/useI18n';

export interface ComboOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ComboBoxHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface ComboBoxProps {
  fieldName?: string;
  label?: string;
  helpText?: string;
  placeholder?: string;
  options?: ComboOption[];
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  value?: string;
  onChange?: (value: string, label: string) => void;
  onBlur?: () => void;
  /** Text direction. Set to "rtl" for right-to-left languages so that the
   * listbox and status live-region render with the correct text alignment. */
  dir?: 'ltr' | 'rtl';
  /**
   * When true, disables the built-in client-side option filtering. All options
   * are always shown regardless of what the user has typed. Use this for
   * server-search patterns where the parent component controls which options
   * appear based on a debounced API call.
   */
  disableFiltering?: boolean;
}

function filterOptions(options: ComboOption[], query: string): ComboOption[] {
  const q = query.toLowerCase().trim();
  if (!q) return options;
  const startsWith: ComboOption[] = [];
  const contains: ComboOption[] = [];
  for (const opt of options) {
    const lower = opt.label.toLowerCase();
    if (lower.startsWith(q)) startsWith.push(opt);
    else if (lower.includes(q)) contains.push(opt);
  }
  return [...startsWith, ...contains];
}

export const ComboBox = forwardRef<ComboBoxHandle, ComboBoxProps>(
  function ComboBox(
    {
      fieldName = '',
      label = '',
      helpText = '',
      placeholder = '--Select--',
      options: optionsProp = [],
      required = false,
      disabled = false,
      invalid = false,
      value: valueProp = '',
      onChange,
      onBlur,
      dir,
      disableFiltering = false,
    },
    ref
  ) {
    const { t } = useI18n();
    const reactId = useId();
    const uid = reactId.replace(/:/g, '');
    const inputId = `${uid}-input`;
    const listId = `${uid}-list`;
    const hintId = `${uid}-hint`;
    const errorId = `${uid}-error`;

    // State machine: 4 variables
    const [inputValue, setInputValue] = useState<string>(() => {
      const match = optionsProp.find((o) => o.value === valueProp);
      return match ? match.label : '';
    });
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [errorMessage, setErrorMessage] = useState('');
    const [customValidity, setCustomValidityState] = useState('');

    const inputRef = useRef<HTMLInputElement>(null);
    // Guards against LWS proxy membrane failures on relatedTarget.closest().
    const isSelectingRef = useRef(false);

    const filteredOptions = useMemo(
      () => (disableFiltering ? optionsProp : filterOptions(optionsProp, inputValue)),
      [disableFiltering, optionsProp, inputValue]
    );

    const selectedLabel =
      optionsProp.find((o) => o.value === valueProp)?.label ?? '';

    function openList() {
      setOpen(true);
      const idx = filteredOptions.findIndex((o) => o.value === valueProp);
      setActiveIndex(idx >= 0 ? idx : 0);
    }

    function closeList(restoreInput: boolean) {
      setOpen(false);
      setActiveIndex(-1);
      if (restoreInput) {
        setInputValue(selectedLabel);
      }
    }

    function selectByIndex(idx: number) {
      const opt = filteredOptions[idx];
      if (!opt || opt.disabled) return;
      setInputValue(opt.label);
      setOpen(false);
      setActiveIndex(-1);
      setErrorMessage('');
      onChange?.(opt.value, opt.label);
    }

    useImperativeHandle(ref, () => ({
      checkValidity() {
        return !required || !!valueProp;
      },
      reportValidity() {
        const valid = !required || !!valueProp;
        setErrorMessage(
          valid ? '' : customValidity || t('validation.required')
        );
        return valid;
      },
      setCustomValidity(message: string) {
        setCustomValidityState(message);
      },
    }));

    function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
      const v = event.target.value;
      setInputValue(v);
      setActiveIndex(-1);
      if (!open) setOpen(true);
    }

    function handleInputClick() {
      if (!open) openList();
    }

    function handleInputBlur(_event: FocusEvent<HTMLInputElement>) {
      if (isSelectingRef.current) {
        isSelectingRef.current = false;
        return;
      }
      closeList(true);
      onBlur?.();
    }

    function handleKeydown(event: KeyboardEvent<HTMLInputElement>) {
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          if (!open) {
            openList();
          } else {
            setActiveIndex((i) => Math.min(i + 1, filteredOptions.length - 1));
          }
          break;
        case 'ArrowUp':
          event.preventDefault();
          if (open) setActiveIndex((i) => Math.max(i - 1, 0));
          break;
        case 'Enter':
          event.preventDefault();
          if (open && activeIndex >= 0) {
            selectByIndex(activeIndex);
          } else if (!open) {
            openList();
          }
          break;
        case 'Escape':
          event.preventDefault();
          closeList(true);
          break;
        case 'Tab':
          if (open) closeList(true);
          break;
        case 'Home':
          if (open) {
            event.preventDefault();
            setActiveIndex(0);
          }
          break;
        case 'End':
          if (open && filteredOptions.length > 0) {
            event.preventDefault();
            setActiveIndex(filteredOptions.length - 1);
          }
          break;
        default:
          break;
      }
    }

    function handleToggleClick() {
      if (open) {
        closeList(true);
      } else {
        openList();
      }
      inputRef.current?.focus();
    }

    function handleClearClick() {
      setInputValue('');
      setOpen(false);
      setActiveIndex(-1);
      setErrorMessage('');
      onChange?.('', '');
      inputRef.current?.focus();
    }

    function handleOptionPointerdown(event: React.PointerEvent) {
      // preventDefault stops the input from losing focus on desktop;
      // pointerdown fires before blur on all pointer types (mouse, touch, stylus)
      // — unlike mousedown which fires AFTER blur on iOS touch sequences.
      event.preventDefault();
      isSelectingRef.current = true;
    }

    function handleOptionClick(idx: number) {
      selectByIndex(idx);
      // FRAC-2A fix: reset the guard after a completed selection so the next
      // blur event (e.g. user tabs away) runs closeList()/onBlur() normally.
      // Without this reset, pointerdown sets isSelectingRef=true, the option
      // click completes, but the ref stays true — the following tab-away blur
      // hits the early-return path and silently skips form-level onBlur().
      isSelectingRef.current = false;
      inputRef.current?.focus();
    }

    const hasError = !!(errorMessage || invalid);
    const inputClass = [
      'usa-combo-box__input',
      hasError ? 'usa-input--error' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const statusText = open
      ? filteredOptions.length === 0
        ? 'No results found'
        : `${filteredOptions.length} result${filteredOptions.length === 1 ? '' : 's'} available`
      : '';

    const ariaDescribedBy =
      [helpText ? hintId : '', errorMessage ? errorId : '']
        .filter(Boolean)
        .join(' ') || undefined;

    const activeDescendant =
      open && activeIndex >= 0 ? `${uid}-opt-${activeIndex}` : undefined;

    return (
      <div className="usa-form-group" dir={dir}>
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
        <div className="usa-combo-box">
          {/* Hidden native select for form submission */}
          <select
            className="usa-combo-box__select"
            name={fieldName}
            aria-hidden="true"
            tabIndex={-1}
            style={{ display: 'none' }}
            value={valueProp}
            onChange={() => {}}
          >
            {optionsProp.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <input
            ref={inputRef}
            id={inputId}
            className={inputClass}
            type="text"
            role="combobox"
            autoComplete="off"
            aria-expanded={open ? 'true' : 'false'}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={activeDescendant}
            aria-describedby={ariaDescribedBy}
            aria-invalid={hasError ? 'true' : 'false'}
            aria-required={required ? 'true' : undefined}
            placeholder={placeholder}
            disabled={disabled}
            value={inputValue}
            onChange={handleInputChange}
            onClick={handleInputClick}
            onBlur={handleInputBlur}
            onKeyDown={handleKeydown}
          />

          <span className="usa-combo-box__input-button-separator">&nbsp;</span>

          <button
            type="button"
            className="usa-combo-box__toggle-list"
            tabIndex={-1}
            aria-label="Toggle options list"
            onPointerDown={() => { isSelectingRef.current = true; }}
            onClick={handleToggleClick}
            disabled={disabled}
          >
            &nbsp;
          </button>

          {valueProp && !disabled && (
            <button
              type="button"
              className="usa-combo-box__clear-input"
              tabIndex={-1}
              aria-label="Clear selection"
              onClick={handleClearClick}
            >
              &nbsp;
            </button>
          )}

          <ul
            id={listId}
            className="usa-combo-box__list"
            hidden={!open}
            role="listbox"
            aria-label={label || 'Options'}
            dir={dir}
          >
            {filteredOptions.map((opt, idx) => (
              <li
                key={opt.value}
                id={`${uid}-opt-${idx}`}
                role="option"
                aria-selected={opt.value === valueProp ? 'true' : 'false'}
                aria-disabled={opt.disabled ? 'true' : undefined}
                className={[
                  'usa-combo-box__list-option',
                  idx === activeIndex
                    ? 'usa-combo-box__list-option--focused'
                    : '',
                  opt.value === valueProp
                    ? 'usa-combo-box__list-option--selected'
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onPointerDown={handleOptionPointerdown}
                onClick={() => handleOptionClick(idx)}
              >
                {opt.label}
              </li>
            ))}
          </ul>

          {/* Polite live region — always in DOM so AT registers it */}
          <div
            className="usa-combo-box__status usa-sr-only"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          >
            {statusText}
          </div>
        </div>
      </div>
    );
  }
);
