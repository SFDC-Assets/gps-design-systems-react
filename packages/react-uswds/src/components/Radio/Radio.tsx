/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useId, type ChangeEvent } from 'react';

export interface RadioProps {
  fieldName?: string;
  label?: string;
  value?: string;
  checked?: boolean;
  disabled?: boolean;
  tile?: boolean;
  helpText?: string;
  onChange?: (detail: { value: string; checked: boolean }) => void;
}

export function Radio({
  fieldName = '',
  label = '',
  value = '',
  checked = false,
  disabled = false,
  tile = false,
  helpText,
  onChange,
}: RadioProps) {
  const reactId = useId();
  const uid = reactId.replace(/:/g, '');

  const wrapperClass = tile ? 'usa-radio usa-radio--tile' : 'usa-radio';
  const inputClass = tile
    ? 'usa-radio__input usa-radio__input--tile'
    : 'usa-radio__input';

  function handleChange(_e: ChangeEvent<HTMLInputElement>) {
    onChange?.({ value, checked: true });
  }

  return (
    <div className={wrapperClass}>
      <input
        className={inputClass}
        id={uid}
        type="radio"
        name={fieldName}
        value={value}
        checked={checked}
        disabled={disabled}
        onChange={handleChange}
      />
      <label className="usa-radio__label" htmlFor={uid}>
        {label}
        {helpText && (
          <span className="usa-radio__label-description">{helpText}</span>
        )}
      </label>
    </div>
  );
}
