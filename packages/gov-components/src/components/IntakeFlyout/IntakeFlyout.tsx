import { useEffect, useRef, useState } from 'react';
import { StepProgressBar } from '../StepProgressBar/StepProgressBar';
import { PrefillNotice } from '../PrefillNotice/PrefillNotice';
import { ErrorSummary } from '../ErrorSummary/ErrorSummary';
import { useI18n } from '../../hooks/useI18n';

export interface IntakeFlyoutProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: Record<string, string>) => Promise<void>;
  mode: 'account' | 'contact';
  heading?: string;
  prefillData?: Record<string, string>;
  className?: string;
}

export function IntakeFlyout({
  open,
  onClose,
  onSubmit,
  mode,
  heading,
  prefillData,
  className,
}: IntakeFlyoutProps) {
  const { t } = useI18n();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<{ id: string; message: string }[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({
    firstName: prefillData?.firstName ?? '',
    lastName: prefillData?.lastName ?? '',
    email: '',
    address: '',
  });
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onCloseRef.current();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  if (!open) return null;

  const totalSteps = 2;

  function validateStep1(): boolean {
    const errs: { id: string; message: string }[] = [];
    if (!formData.firstName.trim()) errs.push({ id: 'firstName', message: t('intakeFlyout.firstNameRequired') });
    if (!formData.lastName.trim()) errs.push({ id: 'lastName', message: t('intakeFlyout.lastNameRequired') });
    if (!formData.email.trim()) errs.push({ id: 'email', message: t('intakeFlyout.emailRequired') });
    setErrors(errs);
    return errs.length === 0;
  }

  function handleSubmit() {
    setSubmitting(true);
    onSubmit(formData).then(() => setSubmitting(false)).catch(() => setSubmitting(false));
  }

  return (
    <div
      className={['usa-intake-flyout', className].filter(Boolean).join(' ')}
      role="dialog"
      aria-modal="true"
      aria-labelledby="intake-flyout-heading"
    >
      <div className="usa-intake-flyout__header">
        <h2 id="intake-flyout-heading">{heading ?? (mode === 'contact' ? t('intakeFlyout.headingContact') : t('intakeFlyout.headingAccount'))}</h2>
        <button
          ref={closeRef}
          type="button"
          className="usa-button usa-button--unstyled"
          aria-label={t('intakeFlyout.closeAriaLabel')}
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <StepProgressBar totalSteps={totalSteps} currentStep={step} />

      {prefillData && (
        <PrefillNotice sourceLabel="your profile" />
      )}

      {errors.length > 0 && (
        <ErrorSummary errors={errors} focusOnMount />
      )}

      <div className="usa-intake-flyout__body" aria-busy={submitting}>
        {step === 1 && (
          <div className="usa-form-group">
            <label className="usa-label" htmlFor="intake-firstName">{t('intakeFlyout.firstNameLabel')}</label>
            <input
              id="intake-firstName"
              className="usa-input"
              type="text"
              value={formData.firstName}
              required
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            />
            <label className="usa-label" htmlFor="intake-lastName">{t('intakeFlyout.lastNameLabel')}</label>
            <input
              id="intake-lastName"
              className="usa-input"
              type="text"
              value={formData.lastName}
              required
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            />
            <label className="usa-label" htmlFor="intake-email">{t('intakeFlyout.emailLabel')}</label>
            <input
              id="intake-email"
              className="usa-input"
              type="email"
              value={formData.email}
              required
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
        )}
        {step === 2 && (
          <div className="usa-form-group">
            <label className="usa-label" htmlFor="intake-address">{t('intakeFlyout.addressLabel')}</label>
            <input
              id="intake-address"
              className="usa-input"
              type="text"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
          </div>
        )}
      </div>

      <div className="usa-intake-flyout__footer">
        {step > 1 && (
          <button type="button" className="usa-button usa-button--outline" onClick={() => setStep((s) => s - 1)}>
            {t('intakeFlyout.back')}
          </button>
        )}
        {step < totalSteps ? (
          <button
            type="button"
            className="usa-button"
            onClick={() => { if (validateStep1()) setStep((s) => s + 1); }}
          >
            {t('intakeFlyout.next')}
          </button>
        ) : (
          <button type="button" className="usa-button" disabled={submitting} onClick={handleSubmit}>
            {submitting ? t('intakeFlyout.submitting') : t('intakeFlyout.submit')}
          </button>
        )}
      </div>
    </div>
  );
}
