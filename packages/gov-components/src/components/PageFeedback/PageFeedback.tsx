import { useState } from 'react';

type FeedbackState = 'initial' | 'rated' | 'completed';

export interface PageFeedbackProps {
  question?: string;
  type?: 'binary';
  followUpQuestion?: string;
  onRate?: (rating: 'yes' | 'no') => void;
  onFollowUp?: (text: string) => void;
  className?: string;
}

export function PageFeedback({
  question = 'Was this page helpful?',
  type: _type = 'binary',
  followUpQuestion,
  onRate,
  onFollowUp,
  className,
}: PageFeedbackProps) {
  const [state, setState] = useState<FeedbackState>('initial');
  const [followUpText, setFollowUpText] = useState('');

  function handleRate(rating: 'yes' | 'no') {
    onRate?.(rating);
    if (followUpQuestion) {
      setState('rated');
    } else {
      setState('completed');
    }
  }

  function handleSubmit() {
    onFollowUp?.(followUpText);
    setState('completed');
  }

  function handleSkip() {
    setState('completed');
  }

  const classes = ['usa-page-feedback', className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {state === 'initial' && (
        <>
          <p className="usa-page-feedback__question">{question}</p>
          <div role="group" aria-label={question}>
            <button
              type="button"
              className="usa-button"
              aria-label="Yes, this page was helpful"
              onClick={() => handleRate('yes')}
            >
              Yes
            </button>
            <button
              type="button"
              className="usa-button usa-button--outline"
              aria-label="No, this page was not helpful"
              onClick={() => handleRate('no')}
            >
              No
            </button>
          </div>
        </>
      )}

      {state === 'rated' && followUpQuestion && (
        <div className="usa-page-feedback__followup">
          <p>{followUpQuestion}</p>
          <textarea
            className="usa-textarea"
            aria-label={followUpQuestion}
            value={followUpText}
            onChange={(e) => setFollowUpText(e.target.value)}
          />
          <button type="button" className="usa-button" onClick={handleSubmit}>
            Submit
          </button>
          <button type="button" className="usa-button usa-button--unstyled" onClick={handleSkip}>
            Skip
          </button>
        </div>
      )}

      {state === 'completed' && (
        <div className="usa-page-feedback__confirmation" aria-live="polite">
          Thank you for your feedback.
        </div>
      )}
    </div>
  );
}
