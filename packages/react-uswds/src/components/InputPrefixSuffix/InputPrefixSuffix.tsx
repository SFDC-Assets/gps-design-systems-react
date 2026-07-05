/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import {
  useState,
  useId,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
} from 'react';
import { computeAriaDescribedBy } from '../../utils/formUtils';
import { useUniqueId } from '../../hooks/useUniqueId';
import { useI18n } from '../../hooks/useI18n';

export interface InputPrefixSuffixHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface InputPrefixSuffixProps {
  fieldName?: string;
  label?: string;
  ariaLabel?: string;
  prefix?: string;
  suffix?: string;
  /** "sm" | "lg" | "" — maps to usa-input-group--sm / usa-input-group--lg */
  size?: 'sm' | 'lg' | '';
  type?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

export const InputPrefixSuffix = forwardRef<
  InputPrefixSuffixHandle,
  InputPrefixSuffixProps
>(function InputPrefixSuffix(
  {
    fieldName = '',
    label = '',
    ariaLabel = '',
    prefix = '',
    suffix = '',
    size = '',
    type = 'text',
    placeholder = '',
    required = false,
    disabled = false,
    readOnly = false,
    invalid = false,
    value: valueProp = '',
    onChange,
    onBlur,
  },
  ref
) {
  const { t } = useI18n();
  const reactId = useId();
  const uid = reactId.replace(/:/g, '');
  const inputId = `${uid}-input`;
  const errorId = `${uid}-error`;
  const labelUid = useUniqueId('usgov-prefix-suffix-label');

  const [errorMessage, setErrorMessage] = useState('');
  const [customValidity, setCustomValidityState] = useState('');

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

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    setErrorMessage('');
    onChange?.(event.target.value);
  }

  function handleBlur() {
    const valid = !required || !!valueProp;
    setErrorMessage(valid ? '' : customValidity || t('validation.required'));
    onBlur?.();
  }

  const hasError = !!(errorMessage || invalid);

  const groupClassNames = [
    'usa-input-group',
    size === 'sm' ? 'usa-input-group--sm' : '',
    size === 'lg' ? 'usa-input-group--lg' : '',
    hasError ? 'usa-input-group--error' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const ariaDescribedBy =
    computeAriaDescribedBy(undefined, errorMessage, '', errorId) ?? undefined;

  const inputEl = (
    <>
      {errorMessage && (
        <span className="usa-error-message" id={errorId} role="alert">
          {errorMessage}
        </span>
      )}
      <div className={groupClassNames}>
        {prefix && (
          <div className="usa-input-prefix" aria-hidden="true">
            {prefix}
          </div>
        )}
        <input
          className="usa-input"
          id={label ? labelUid : inputId}
          name={fieldName}
          type={type}
          value={valueProp}
          placeholder={placeholder || undefined}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-required={required ? 'true' : undefined}
          aria-label={!label && ariaLabel ? ariaLabel : undefined}
          aria-invalid={hasError ? 'true' : 'false'}
          aria-describedby={ariaDescribedBy}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {suffix && (
          <div className="usa-input-suffix" aria-hidden="true">
            {suffix}
          </div>
        )}
      </div>
    </>
  );

  if (label) {
    return (
      <div className="usa-form-group">
        <label className="usa-label" htmlFor={labelUid}>
          {label}
        </label>
        {inputEl}
      </div>
    );
  }

  return inputEl;
});
