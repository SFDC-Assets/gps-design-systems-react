import { useState } from 'react';
import { StepProgressBar } from '../StepProgressBar/StepProgressBar';

export interface WizardOption {
  value: string;
  label: string;
  terminal?: boolean;
}

export interface WizardStep {
  id: string;
  question: string;
  type: 'yesno' | 'single';
  options?: WizardOption[];
}

export interface ServiceFinderWizardProps {
  steps: WizardStep[];
  heading?: string;
  showProgress?: boolean;
  onComplete: (answers: Record<string, string>) => void;
  onStepChange?: (stepId: string, answers: Record<string, string>) => void;
  className?: string;
}

export function ServiceFinderWizard({
  steps,
  heading,
  showProgress,
  onComplete,
  onStepChange,
  className,
}: ServiceFinderWizardProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string>('');

  const step = steps[currentIndex];

  function handleAnswer(value: string) {
    const opt = step.type === 'yesno'
      ? (value === 'yes' ? { value: 'yes', label: 'Yes', terminal: false } : { value: 'no', label: 'No', terminal: true })
      : step.options?.find((o) => o.value === value);

    const newAnswers = { ...answers, [step.id]: value };
    setAnswers(newAnswers);

    if (opt?.terminal || currentIndex >= steps.length - 1) {
      onComplete(newAnswers);
    } else {
      const nextStep = steps[currentIndex + 1];
      onStepChange?.(nextStep.id, newAnswers);
      setCurrentIndex((i) => i + 1);
      setSelected('');
    }
  }

  function handleBack() {
    setCurrentIndex((i) => Math.max(0, i - 1));
    setSelected('');
  }

  return (
    <div className={['usa-service-finder', className].filter(Boolean).join(' ')}>
      {heading && <h2 className="usa-service-finder__heading">{heading}</h2>}
      {showProgress && (
        <StepProgressBar totalSteps={steps.length} currentStep={currentIndex + 1} />
      )}
      <div className="usa-service-finder__step">
        <h3 className="usa-service-finder__question">{step.question}</h3>

        {step.type === 'yesno' && (
          <div className="usa-button-group">
            <button type="button" className="usa-button" onClick={() => handleAnswer('yes')}>Yes</button>
            <button type="button" className="usa-button usa-button--outline" onClick={() => handleAnswer('no')}>No</button>
          </div>
        )}

        {step.type === 'single' && (
          <div className="usa-service-finder__options">
            {step.options?.map((opt) => (
              <div key={opt.value} className="usa-radio">
                <input
                  id={`wizard-${step.id}-${opt.value}`}
                  className="usa-radio__input"
                  type="radio"
                  name={`wizard-${step.id}`}
                  value={opt.value}
                  checked={selected === opt.value}
                  onChange={() => {
                    setSelected(opt.value);
                    handleAnswer(opt.value);
                  }}
                />
                <label className="usa-radio__label" htmlFor={`wizard-${step.id}-${opt.value}`}>
                  {opt.label}
                </label>
              </div>
            ))}
            <div className="usa-service-finder__actions">
              {currentIndex > 0 && (
                <button type="button" className="usa-button usa-button--outline" onClick={handleBack}>Back</button>
              )}
              <button
                type="button"
                className="usa-button"
                disabled={!selected}
                onClick={() => selected && handleAnswer(selected)}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {step.type === 'yesno' && currentIndex > 0 && (
          <button type="button" className="usa-button usa-button--outline" onClick={handleBack}>Back</button>
        )}
      </div>
    </div>
  );
}
