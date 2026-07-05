/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import { useRef, useImperativeHandle, forwardRef } from 'react';
import { useI18n } from '../../hooks/useI18n';

export interface ErrorItem {
  message: string;
  fieldId: string;
  /** BCP 47 language tag for the message text, e.g. "es", "fr". When the
   * backend surfaces a validation string in a language that differs from the
   * UI locale, set this so screen readers switch to the correct TTS voice. */
  lang?: string;
}

export interface ErrorSummaryHandle {
  /** Move focus to the summary container so AT reads the error list immediately. */
  focusSummary: () => void;
}

export interface ErrorSummaryProps {
  heading?: string;
  errors?: ErrorItem[];
}

export const ErrorSummary = forwardRef<ErrorSummaryHandle, ErrorSummaryProps>(
  function ErrorSummary({ heading, errors = [] }, ref) {
    const { t } = useI18n();
    const resolvedHeading = heading ?? t('errorSummary.heading');
    const divRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      focusSummary() {
        divRef.current?.focus();
      },
    }));

    if (!errors || errors.length === 0) {
      return null;
    }

    // When all errors share the same non-undefined lang, annotate the alert
    // container so the live-region announcement fires in the right TTS voice.
    // Mixed or absent langs: leave the container unlabelled so AT inherits the
    // page language, and per-item lang attributes carry the distinction.
    const langs = errors.map((e) => e.lang).filter(Boolean) as string[];
    const uniqueLangs = Array.from(new Set(langs));
    const containerLang =
      uniqueLangs.length === 1 && langs.length === errors.length
        ? uniqueLangs[0]
        : undefined;

    return (
      /*
       * tabIndex={-1} is intentional: the consuming form calls focusSummary()
       * after a failed submit so AT reads the summary immediately. It must be
       * programmatically focusable without entering the natural tab order.
       */
      <div
        ref={divRef}
        className="usa-error-summary"
        tabIndex={-1}
        role="alert"
        lang={containerLang}
      >
        <h2 className="usa-error-summary__heading">{resolvedHeading}</h2>
        <ul className="usa-list usa-list--unstyled">
          {errors.map((error, idx) => (
            <li key={`err-${idx}`}>
              <a href={`#${error.fieldId}`} lang={error.lang}>{error.message}</a>
            </li>
          ))}
        </ul>
      </div>
    );
  }
);
