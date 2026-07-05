/* Copyright (c) 2026, Salesforce Shannon Schupbach. All rights reserved. Licensed under the Apache License, Version 2.0. */
import type { HeadingLevel } from '../Alert/Alert';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type StepStatus = 'complete' | 'current' | 'incomplete';

export interface StepInput {
  label: string;
  status?: StepStatus;
}

interface ComputedStep {
  key: number;
  label: string;
  segmentClass: string;
  ariaCurrent: 'step' | undefined;
  srStatus: string;
}

export interface StepIndicatorProps {
  /** JSON string or pre-parsed array of step objects. */
  steps?: StepInput[] | string;
  /** Show numeric counters in each segment circle. */
  counters?: boolean;
  /** Hide segment text labels (labels still announced to screen readers). */
  noLabels?: boolean;
  /** Center-align the step segments. */
  centered?: boolean;
  /** Heading level for the current-step header. Defaults to h4. */
  headingLevel?: HeadingLevel;
  /** Text direction. Set to "rtl" for right-to-left languages so the browser
   * renders the step sequence in the correct visual order. */
  dir?: 'ltr' | 'rtl';
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const VALID_HEADINGS = new Set<HeadingLevel>(['h2', 'h3', 'h4', 'h5', 'h6']);

const SR_STATUS_MAP: Record<StepStatus, string> = {
  complete: 'completed',
  current: 'current',
  incomplete: 'not completed',
};

function parseSteps(raw: StepInput[] | string): ComputedStep[] {
  try {
    const parsed: unknown =
      typeof raw === 'string' ? JSON.parse(raw || '[]') : raw;
    if (!Array.isArray(parsed)) return [];
    return (parsed as StepInput[]).map((step, i) => {
      const status: StepStatus = step.status || 'incomplete';
      let segmentClass = 'usa-step-indicator__segment';
      if (status === 'complete') {
        segmentClass += ' usa-step-indicator__segment--complete';
      } else if (status === 'current') {
        segmentClass += ' usa-step-indicator__segment--current';
      }
      return {
        key: i,
        label: step.label,
        segmentClass,
        ariaCurrent: status === 'current' ? 'step' : undefined,
        srStatus: SR_STATUS_MAP[status] ?? 'not completed',
      };
    });
  } catch {
    return [];
  }
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export function StepIndicator({
  steps = '[]',
  counters = false,
  noLabels = false,
  centered = false,
  headingLevel = 'h4',
  dir,
}: StepIndicatorProps) {
  const resolvedLevel: HeadingLevel = VALID_HEADINGS.has(headingLevel)
    ? headingLevel
    : 'h4';

  const computedSteps = parseSteps(steps);

  const currentIndex = computedSteps.findIndex((s) => s.ariaCurrent === 'step');
  const currentStepIndex = currentIndex >= 0 ? currentIndex : 0;
  const currentStep = currentStepIndex + 1;
  const totalSteps = computedSteps.length;
  const currentStepLabel =
    computedSteps.length > 0 ? computedSteps[currentStepIndex].label : '';

  const wrapperClass = [
    'usa-step-indicator',
    counters ? 'usa-step-indicator--counters' : '',
    noLabels ? 'usa-step-indicator--no-labels' : '',
    centered ? 'usa-step-indicator--center' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const HeadingTag = resolvedLevel;

  const headingContent = (
    <>
      <span className="usa-step-indicator__heading-counter">
        <span className="usa-sr-only">Step</span>
        <span className="usa-step-indicator__current-step">{currentStep}</span>
        <span className="usa-step-indicator__total-steps">
          {' '}
          of {totalSteps}
        </span>
      </span>
      <span className="usa-step-indicator__heading-text">
        {currentStepLabel}
      </span>
    </>
  );

  return (
    <div className={wrapperClass} role="region" aria-label="progress" dir={dir}>
      <ol
        className="usa-step-indicator__segments"
        aria-hidden={noLabels ? 'true' : undefined}
        dir={dir}
      >
        {computedSteps.map((step) => (
          <li
            key={step.key}
            className={step.segmentClass}
            aria-current={noLabels ? undefined : step.ariaCurrent}
          >
            <span className="usa-step-indicator__segment-label">
              {step.label}
              <span className="usa-sr-only">{step.srStatus}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="usa-step-indicator__header">
        <HeadingTag className="usa-step-indicator__heading">
          {headingContent}
        </HeadingTag>
      </div>
    </div>
  );
}
