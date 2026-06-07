import { useId, useRef } from 'react';

export interface SignatureCaptureProps {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  onSign: (dataUrl: string) => void;
  onClear?: () => void;
  className?: string;
}

export function SignatureCapture({
  id,
  label,
  hint,
  error,
  disabled,
  onSign,
  onClear,
  className,
}: SignatureCaptureProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hintId = useId();
  const errorId = useId();

  const displayHint = hint ?? 'Use your mouse, touchscreen, or stylus to sign.';

  function handleClear() {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx?.clearRect(0, 0, canvas.width, canvas.height);
    }
    onClear?.();
    onSign('');
  }

  return (
    <div
      className={[
        'usa-form-group',
        error ? 'usa-form-group--error' : null,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <label className="usa-label" htmlFor={id}>{label}</label>
      <span id={hintId} className="usa-hint">{displayHint}</span>
      {error && (
        <span id={errorId} className="usa-error-message" role="alert">{error}</span>
      )}
      <div className="usa-signature-capture">
        <canvas
          id={id}
          ref={canvasRef}
          className="usa-signature-capture__canvas"
          aria-label={label}
          aria-describedby={hintId}
          width={400}
          height={150}
        />
        <button
          type="button"
          className="usa-button usa-button--unstyled usa-signature-capture__clear"
          onClick={handleClear}
          disabled={disabled}
        >
          Clear signature
        </button>
      </div>
    </div>
  );
}
