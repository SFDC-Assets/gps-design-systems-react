export type TimelineStepStatus = 'completed' | 'current' | 'pending' | 'error';

export interface TimelineStep {
  id: string;
  label: string;
  status?: TimelineStepStatus;
  date?: string;
  description?: string;
}

export interface ApplicationStatusTimelineProps {
  steps: TimelineStep[];
  currentStepId?: string;
  showDates?: boolean;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}

export function ApplicationStatusTimeline({
  steps,
  currentStepId,
  showDates = true,
  orientation,
  className,
}: ApplicationStatusTimelineProps) {
  // Warn if currentStepId not found
  if (currentStepId && !steps.find((s) => s.id === currentStepId)) {
    // eslint-disable-next-line no-console
    console.warn(`[ApplicationStatusTimeline] currentStepId "${currentStepId}" not found in steps.`);
  }

  const rootClasses = [
    'usa-timeline',
    orientation === 'horizontal' ? 'usa-timeline--horizontal' : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <ol className={rootClasses}>
      {steps.map((step) => {
        // When currentStepId is provided, use it exclusively; ignore step.status === 'current'
        const isCurrent = currentStepId
          ? step.id === currentStepId
          : step.status === 'current';
        const stepStatus = isCurrent ? 'current' : (step.status ?? 'pending');

        return (
          <li
            key={step.id}
            className={`usa-timeline__step usa-timeline__step--${stepStatus}`}
            aria-current={isCurrent ? 'step' : undefined}
          >
            <div className="usa-timeline__status-icon" aria-hidden="true" />
            <div className="usa-timeline__content">
              <h3 className="usa-timeline__label">
                {step.label}
                {stepStatus === 'completed' && (
                  <span className="usa-sr-only"> (completed)</span>
                )}
                {stepStatus === 'pending' && (
                  <span className="usa-sr-only"> (not yet started)</span>
                )}
              </h3>
              {showDates && step.date && (
                <time className="usa-timeline__date" dateTime={step.date}>
                  {step.date}
                </time>
              )}
              {step.description && (
                <p className="usa-timeline__description">{step.description}</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
