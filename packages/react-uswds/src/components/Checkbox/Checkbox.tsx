/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import {
  useId,
  useEffect,
  useRef,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
} from 'react';

export interface CheckboxHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface CheckboxProps {
  fieldName?: string;
  label?: string;
  value?: string;
  checked?: boolean;
  disabled?: boolean;
  tile?: boolean;
  indeterminate?: boolean;
  onChange?: (detail: { value: string; checked: boolean }) => void;
}

export const Checkbox = forwardRef<CheckboxHandle, CheckboxProps>(
  function Checkbox(
    {
      fieldName = '',
      label = '',
      value = '',
      checked = false,
      disabled = false,
      tile = false,
      indeterminate = false,
      onChange,
    },
    ref
  ) {
    const reactId = useId();
    const uid = reactId.replace(/:/g, '');
    const inputRef = useRef<HTMLInputElement>(null);

    // HTML indeterminate is imperative — must be set via DOM property
    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    useImperativeHandle(ref, () => ({
      checkValidity: () => true,
      reportValidity: () => true,
      setCustomValidity: () => {},
    }));

    function handleChange(event: ChangeEvent<HTMLInputElement>) {
      onChange?.({ value, checked: event.target.checked });
    }

    const wrapperClass = tile
      ? 'usa-checkbox usa-checkbox--tile'
      : 'usa-checkbox';
    const inputClass = tile
      ? 'usa-checkbox__input usa-checkbox__input--tile'
      : 'usa-checkbox__input';

    return (
      <div className={wrapperClass}>
        <input
          ref={inputRef}
          className={inputClass}
          id={uid}
          type="checkbox"
          name={fieldName}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={handleChange}
        />
        <label className="usa-checkbox__label" htmlFor={uid}>
          {label}
        </label>
      </div>
    );
  }
);
