export interface StepProgressBarProps {
  totalSteps: number;
  currentStep: number;
  label?: string;
  showLabel?: boolean;
  stepLabels?: string[];
  className?: string;
}

export function StepProgressBar({
  totalSteps,
  currentStep,
  label,
  showLabel,
  stepLabels,
  className,
}: StepProgressBarProps) {
  const clampedStep = Math.max(1, Math.min(currentStep, totalSteps));

  if (stepLabels && stepLabels.length !== totalSteps) {
    // eslint-disable-next-line no-console
    console.warn(
      `[StepProgressBar] stepLabels length (${stepLabels.length}) does not match totalSteps (${totalSteps}). stepLabels will be ignored.`
    );
  }

  const validStepLabels =
    stepLabels && stepLabels.length === totalSteps ? stepLabels : undefined;

  const displayLabel = label || `Step ${clampedStep} of ${totalSteps}`;
  const ariaLabel = label || `Step ${clampedStep} of ${totalSteps}`;

  const rootClasses = ['usa-step-progress', className].filter(Boolean).join(' ');

  return (
    <div
      className={rootClasses}
      role="progressbar"
      aria-valuenow={clampedStep}
      aria-valuemin={1}
      aria-valuemax={totalSteps}
      aria-label={ariaLabel}
    >
      {showLabel && (
        <p className="usa-step-progress__label">{displayLabel}</p>
      )}
      <ol className="usa-step-progress__bar">
        {Array.from({ length: totalSteps }, (_, i) => {
          const stepNum = i + 1;
          const isFilled = stepNum <= clampedStep;
          const isCurrent = stepNum === clampedStep;

          const segmentClasses = [
            'usa-step-progress__segment',
            isFilled ? 'usa-step-progress__segment--filled' : null,
            isCurrent ? 'usa-step-progress__segment--current' : null,
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <li key={stepNum} className={segmentClasses}>
              {validStepLabels && (
                <span className="usa-sr-only">{validStepLabels[i]}</span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
