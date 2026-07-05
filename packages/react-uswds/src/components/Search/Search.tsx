/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { type FormEvent, useState } from 'react';

export type SearchSize = 'small' | 'medium' | 'big';

export interface SearchProps {
  fieldName?: string;
  label?: string;
  buttonText?: string;
  sectionLabel?: string;
  size?: SearchSize;
  defaultValue?: string;
  onSearch?: (value: string) => void;
  onChange?: (value: string) => void;
}

const SIZE_CLASS_MAP: Record<SearchSize, string> = {
  small: 'usa-search usa-search--small',
  medium: 'usa-search',
  big: 'usa-search usa-search--big',
};

export function Search({
  fieldName = '',
  label = 'Search',
  buttonText = '',
  sectionLabel = 'Search component',
  size = 'medium',
  defaultValue = '',
  onSearch,
  onChange,
}: SearchProps) {
  const [value, setValue] = useState(defaultValue);
  const [uid] = useState(() => `usgov-search-${Math.random().toString(36).slice(2)}`);
  const inputId = fieldName || uid;

  const formClassName = SIZE_CLASS_MAP[size] ?? SIZE_CLASS_MAP.medium;
  const isSmall = size === 'small';
  const computedButtonText = buttonText || label;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearch?.(value);
  }

  function handleChange(event: FormEvent<HTMLInputElement>) {
    const next = (event.target as HTMLInputElement).value;
    setValue(next);
    onChange?.(next);
  }

  return (
    <section aria-label={sectionLabel}>
      <form className={formClassName} role="search" onSubmit={handleSubmit}>
        <label className="usa-sr-only" htmlFor={inputId}>
          {label}
        </label>
        <input
          className="usa-input"
          id={inputId}
          type="search"
          name={fieldName}
          value={value}
          onChange={handleChange}
        />
        <button className="usa-button" type="submit">
          {isSmall ? (
            <span className="usa-sr-only">{computedButtonText}</span>
          ) : (
            <span className="usa-search__submit-text">
              {computedButtonText}
            </span>
          )}
        </button>
      </form>
    </section>
  );
}
