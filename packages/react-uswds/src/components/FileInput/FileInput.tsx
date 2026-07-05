/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * SECURITY: The `accept` attribute and client-side MIME checks here are a UX
 * convenience only — they can be bypassed via browser devtools or a proxy.
 * The server receiving uploaded files MUST re-validate MIME type,
 * file extension, and strip scripts from SVG content server-side.
 */
import {
  useState,
  useId,
  useRef,
  useImperativeHandle,
  forwardRef,
  type ChangeEvent,
} from 'react';
import { useI18n } from '../../hooks/useI18n';

export interface FileInputHandle {
  checkValidity: () => boolean;
  reportValidity: () => boolean;
  setCustomValidity: (message: string) => void;
}

export interface FileInputProps {
  fieldName?: string;
  label?: string;
  helpText?: string;
  multiple?: boolean;
  required?: boolean;
  disabled?: boolean;
  invalid?: boolean;
  accept?: string;
  onChange?: (files: FileList | null) => void;
  onValidationError?: (rejectedNames: string[]) => void;
  onBlur?: () => void;
}

function acceptsFile(accept: string, file: File): boolean {
  if (!accept) return true;
  return accept.split(',').some((token) => {
    const t = token.trim().toLowerCase();
    if (t.startsWith('.')) return file.name.toLowerCase().endsWith(t);
    if (t.endsWith('/*')) return file.type.startsWith(t.slice(0, -1));
    return file.type === t;
  });
}

export const FileInput = forwardRef<FileInputHandle, FileInputProps>(
  function FileInput(
    {
      fieldName = '',
      label = '',
      helpText = '',
      multiple = false,
      required = false,
      disabled = false,
      invalid = false,
      accept = '',
      onChange,
      onValidationError,
      onBlur,
    },
    ref
  ) {
    const reactId = useId();
    const uid = reactId.replace(/:/g, '');
    const inputId = `${uid}-input`;
    const errorId = `${uid}-error`;
    const hintId = `${uid}-hint`;

    const { t } = useI18n();
    const [errorMessage, setErrorMessage] = useState('');
    const [customValidity, setCustomValidityState] = useState('');
    const [hasFiles, setHasFiles] = useState(false);
    // inputRef keeps file access within the same JS module scope — never reads
    // event.target.files across the LWS proxy membrane boundary.
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => ({
      checkValidity() {
        return !required || hasFiles;
      },
      reportValidity() {
        const valid = !required || hasFiles;
        setErrorMessage(
          valid ? '' : customValidity || t('validation.required')
        );
        return valid;
      },
      setCustomValidity(message: string) {
        setCustomValidityState(message);
      },
    }));

    function handleChange(_event: ChangeEvent<HTMLInputElement>) {
      // Read from inputRef.current rather than event.target — under LWS,
      // event.target is a namespace-scoped Proxy whose .files getter may return
      // null when the component lives in a different LWC namespace than the
      // bridge. inputRef.current is a direct DOM reference within this module's
      // scope and is never wrapped by the proxy membrane.
      const files = inputRef.current?.files ?? null;

      if (files && accept) {
        const rejected = Array.from(files).filter(
          (f) => !acceptsFile(accept, f)
        );
        if (rejected.length > 0) {
          const names = rejected.map((f) => f.name).join(', ');
          setErrorMessage(`One or more files are not an accepted type: ${names}`);
          onValidationError?.(rejected.map((f) => f.name));
          return;
        }
      }

      setHasFiles(!!(files && files.length > 0));
      setErrorMessage('');
      onChange?.(files);
    }

    function handleBlur() {
      onBlur?.();
    }

    const hasError = !!(errorMessage || invalid);
    const inputClass = hasError
      ? 'usa-file-input usa-input--error'
      : 'usa-file-input';

    return (
      <div className={`usa-form-group${hasError ? ' usa-form-group--error' : ''}`}>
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
        <div className="usa-file-input__target">
          <div className="usa-file-input__instructions" aria-hidden="true">
            <span className="usa-file-input__drag-text">{t('fileInput.dragText')}</span>
            <span className="usa-file-input__choose">{t('fileInput.chooseText')}</span>
          </div>
          <div className="usa-file-input__box" />
          <input
            ref={inputRef}
            className={inputClass}
            id={inputId}
            name={fieldName}
            type="file"
            accept={accept || undefined}
            multiple={multiple}
            disabled={disabled}
            required={required}
            aria-required={required ? 'true' : undefined}
            aria-invalid={hasError ? 'true' : 'false'}
            aria-describedby={
              [helpText ? hintId : '', errorMessage ? errorId : '']
                .filter(Boolean)
                .join(' ') || undefined
            }
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>
      </div>
    );
  }
);
