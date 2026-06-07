/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * WizardPage — FOIA Request Wizard refactored to use Zustand + React Hook Form.
 *
 * BEFORE (OmniScript mental model):
 *   - Every field lives in useState at the top of the page component.
 *   - Step validation is a manual if/else block; errors are string[].
 *   - The form payload is implicit — scattered across many state variables.
 *   - React re-renders the entire wizard on every keystroke (controlled inputs).
 *
 * AFTER (Zustand + RHF mental model):
 *   ┌──────────────────────────────────────────────────────────────────────┐
 *   │  Zustand store  = Global memory across all steps                    │
 *   │  RHF + Zod      = Per-step local validation (uncontrolled inputs)   │
 *   │  Gateway        = Single submit call in the orchestrator            │
 *   └──────────────────────────────────────────────────────────────────────┘
 *
 * KEY BENEFITS FOR YOUR TEAM:
 *
 * 1. DECOUPLED STEPS — StepAgency and StepDraft don't know each other exist.
 *    Multiple developers can work on different steps simultaneously.
 *
 * 2. NO RE-RENDER BOTTLENECKS — RHF uses uncontrolled inputs. Typing in a
 *    textarea does NOT re-render the wizard or other steps.
 *
 * 3. BACK NAVIGATION PRESERVES INPUT — Zustand payload is read as defaultValues
 *    when a step mounts. The user's answers survive forward/back navigation.
 *
 * 4. CLEAR BACKEND BOUNDARY — handleFinalSubmit in the orchestrator makes
 *    exactly one gateway.post() call. Backend Apex/Flow handles everything else.
 *
 * 5. TYPED PAYLOAD — TypeScript knows the exact shape sent to Salesforce.
 *    No more runtime surprises from misspelled field names.
 */
import { useState } from 'react';
import { z } from 'zod';
import { useController } from 'react-hook-form';
import {
  StepIndicator,
  Alert,
  Button,
  Input,
  CharacterCount,
  Select,
  Checkbox,
  ErrorSummary,
  SummaryBox,
  Modal,
  Search,
  CardGroup,
  Card,
} from '@sfgps-ds/react-uswds';
import type { StepInput } from '@sfgps-ds/react-uswds';
import { Spinner } from '@gov-ido/gov-components';
import {
  createWizardStore,
  useWizardStep,
  useGatewayMutation,
} from '@sfgps-ds/react-bridge';

// ---------------------------------------------------------------------------
// 1. PAYLOAD TYPE — the complete object that will be sent to Salesforce.
//    Define this first. Every step only fills in its slice.
// ---------------------------------------------------------------------------

interface FoiaPayload {
  // Step 2: Agency
  agency: string;
  // Step 3: Draft
  subject: string;
  body: string;
  format: string;
  feeWaiver: boolean;
  expedited: boolean;
  emailDelivery: boolean;
}

// ---------------------------------------------------------------------------
// 2. ZUSTAND STORE — created once at module scope, never inside a component.
//    This is the global memory that replaces OmniScript's JSON Data layer.
// ---------------------------------------------------------------------------

const useFoiaWizard = createWizardStore<FoiaPayload>({
  agency: '',
  subject: '',
  body: '',
  format: '',
  feeWaiver: false,
  expedited: false,
  emailDelivery: false,
});

// ---------------------------------------------------------------------------
// 3. ZOD SCHEMAS — one per step, validating only that step's fields.
//    Zod enforces validation rules that OmniScript Script Elements handled.
// ---------------------------------------------------------------------------

const agencySchema = z.object({
  agency: z.string().min(1, 'Select an agency to continue'),
});

const draftSchema = z.object({
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  body: z.string().min(20, 'Request body must be at least 20 characters').max(2000),
  format: z.string().optional(),
  feeWaiver: z.boolean().optional(),
  expedited: z.boolean().optional(),
  emailDelivery: z.boolean().optional(),
});

// ---------------------------------------------------------------------------
// 4. STEP COMPONENTS — each is a self-contained form.
//    Reads defaultValues from the store, validates locally, saves to store.
// ---------------------------------------------------------------------------

const AGENCY_OPTIONS = [
  { value: 'cia', label: 'Central Intelligence Agency' },
  { value: 'dhs', label: 'Department of Homeland Security' },
  { value: 'dod', label: 'Department of Defense' },
  { value: 'doe', label: 'Department of Energy' },
  { value: 'doj', label: 'Department of Justice' },
  { value: 'dos', label: 'Department of State' },
  { value: 'epa', label: 'Environmental Protection Agency' },
  { value: 'fbi', label: 'Federal Bureau of Investigation' },
  { value: 'nasa', label: 'National Aeronautics and Space Administration' },
  { value: 'nsa', label: 'National Security Agency' },
];

const FORMAT_OPTIONS = [
  { value: '', label: '- Select -' },
  { value: 'electronic', label: 'Electronic' },
  { value: 'paper', label: 'Paper' },
  { value: 'both', label: 'Both' },
];

// Step 1 — Research (no form, just informational)
function StepResearch({ onNext }: { onNext: () => void }) {
  return (
    <div>
      <Alert
        variant="info"
        heading="Check public records first"
        headingLevel="h3"
        body="Many documents are already publicly available. Search existing records before filing a formal FOIA request to save time."
      />
      <div style={{ marginTop: '24px' }}>
        <Search fieldName="public-records" label="Search public records" onSearch={() => {}} />
      </div>
      <h2 style={{ marginTop: '32px' }}>Resources</h2>
      <CardGroup>
        <Card heading="FOIA Guide" headingLevel="h3" body="<p>Learn about the Freedom of Information Act and how the process works.</p>" />
        <Card heading="Agency Directory" headingLevel="h3" body="<p>Browse all federal agencies and their FOIA contact information.</p>" />
        <Card heading="FAQ" headingLevel="h3" body="<p>Answers to common questions about filing requests, fee waivers, and appeals.</p>" />
      </CardGroup>
      <div style={{ marginTop: '24px' }}>
        <Button label="Next &#8594;" onClick={onNext} />
      </div>
    </div>
  );
}

// Step 2 — Agency selection (RHF + Zod, uses useController for ComboBox-style Select)
function StepAgency({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { payload, updatePayload } = useFoiaWizard();
  const { control, errors, handleStepSubmit } = useWizardStep({
    schema: agencySchema,
    storePayload: payload,
    updatePayload,
    onNext,
  });

  // useController bridges RHF to the USWDS Select component (not a native input)
  const { field: agencyField } = useController({ name: 'agency', control });

  return (
    <form onSubmit={handleStepSubmit} noValidate>
      {errors.agency && (
        <ErrorSummary
          heading="Please fix the following error"
          errors={[{ message: errors.agency.message ?? '', fieldId: 'agency-select' }]}
        />
      )}

      {/* useController gives us onChange/onBlur/value — pass to the USWDS wrapper */}
      <Select
        fieldName="agency-select"
        label="Select agency"
        options={[{ value: '', label: '- Select -' }, ...AGENCY_OPTIONS]}
        value={agencyField.value as string}
        onChange={agencyField.onChange}
      />

      <div style={{ marginTop: '16px' }}>
        <Alert
          variant="warning"
          heading="Single agency per request"
          headingLevel="h3"
          body="You can only submit to one agency per request. For multiple agencies, submit separate requests."
        />
      </div>

      <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
        <Button variant="outline" label="&#8592; Back" onClick={onBack} />
        <Button type="submit" label="Next &#8594;" />
      </div>
    </form>
  );
}

// Step 3 — Draft the request (RHF + Zod for subject/body)
function StepDraft({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { payload, updatePayload } = useFoiaWizard();
  const { control, errors, handleStepSubmit } = useWizardStep({
    schema: draftSchema,
    storePayload: payload,
    updatePayload,
    onNext,
  });

  // useController for all fields: USWDS components use value/onChange(string) callbacks,
  // not native event handlers, so register() (which passes event objects) crashes.
  const { field: subjectField }       = useController({ name: 'subject', control });
  const { field: bodyField }          = useController({ name: 'body', control });
  const { field: formatField }        = useController({ name: 'format', control });
  const { field: feeWaiverField }     = useController({ name: 'feeWaiver', control });
  const { field: expeditedField }     = useController({ name: 'expedited', control });
  const { field: emailDeliveryField } = useController({ name: 'emailDelivery', control });

  const validationErrors = Object.entries(errors).map(([id, err]) => ({
    fieldId: id,
    message: (err as { message?: string })?.message ?? '',
  }));

  return (
    <form onSubmit={handleStepSubmit} noValidate>
      {validationErrors.length > 0 && (
        <ErrorSummary heading="Please fix the following errors" errors={validationErrors} />
      )}

      <Input
        fieldName="subject"
        label="Subject"
        required
        value={subjectField.value as string}
        onChange={subjectField.onChange}
        onBlur={subjectField.onBlur}
      />

      <div style={{ marginTop: '16px' }}>
        <CharacterCount
          fieldName="body"
          label="Request body"
          maxLength={2000}
          inputType="textarea"
          required
          value={bodyField.value as string}
          onChange={bodyField.onChange}
          onBlur={bodyField.onBlur}
        />
      </div>

      <div style={{ marginTop: '16px' }}>
        <Select
          fieldName="format"
          label="Preferred response format"
          options={FORMAT_OPTIONS}
          value={formatField.value as string}
          onChange={formatField.onChange}
        />
      </div>

      <fieldset className="usa-fieldset" style={{ marginTop: '16px' }}>
        <legend className="usa-legend">Options</legend>
        <Checkbox
          fieldName="fee-waiver"
          label="Request fee waiver"
          value="fee-waiver"
          checked={!!feeWaiverField.value}
          onChange={(d) => feeWaiverField.onChange(d.checked)}
        />
        <Checkbox
          fieldName="expedited"
          label="Request expedited processing"
          value="expedited"
          checked={!!expeditedField.value}
          onChange={(d) => expeditedField.onChange(d.checked)}
        />
        <Checkbox
          fieldName="email-delivery"
          label="Deliver response via email"
          value="email-delivery"
          checked={!!emailDeliveryField.value}
          onChange={(d) => emailDeliveryField.onChange(d.checked)}
        />
      </fieldset>

      <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
        <Button variant="outline" label="&#8592; Back" onClick={onBack} />
        <Button variant="secondary" label="Save draft" type="button" />
        <Button type="submit" label="Next &#8594;" />
      </div>
    </form>
  );
}

// Step 4 — Review (read-only summary from Zustand store)
function StepReview({
  onBack,
  onSubmit,
  isSubmitting,
}: {
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
}) {
  const { payload } = useFoiaWizard();
  const agencyLabel = AGENCY_OPTIONS.find((a) => a.value === payload.agency)?.label ?? payload.agency;

  return (
    <div>
      <SummaryBox heading="Your request">
        <ul className="usa-list">
          <li><strong>Agency:</strong> {agencyLabel || 'Not selected'}</li>
          <li><strong>Subject:</strong> {payload.subject || 'Not provided'}</li>
          <li><strong>Body:</strong> {payload.body ? `${payload.body.slice(0, 120)}…` : 'Not provided'}</li>
          <li><strong>Format:</strong> {payload.format || 'Not selected'}</li>
          <li><strong>Fee waiver:</strong> {payload.feeWaiver ? 'Yes' : 'No'}</li>
          <li><strong>Expedited:</strong> {payload.expedited ? 'Yes' : 'No'}</li>
        </ul>
      </SummaryBox>

      <div style={{ marginTop: '16px' }}>
        <Alert
          variant="info"
          heading="Estimated response time"
          body="Most agencies respond within 20 business days. Complex requests may take longer."
        />
      </div>

      <div style={{ marginTop: '24px', display: 'flex', gap: '12px', alignItems: 'center' }}>
        <Button variant="outline" label="&#8592; Back" onClick={onBack} disabled={isSubmitting} />
        <Button
          variant="default"
          label={isSubmitting ? 'Submitting…' : 'Submit'}
          onClick={onSubmit}
          disabled={isSubmitting}
        />
        {isSubmitting && <Spinner label="Submitting your request…" size="sm" />}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. ORCHESTRATOR — tracks current step, handles final gateway.post() call.
//    This is the only place that knows gateway exists.
//    Steps only know about their own form — not about the gateway.
// ---------------------------------------------------------------------------

const STEP_LABELS = ['Research', 'Agency', 'Draft', 'Review'];
const TOTAL_STEPS = STEP_LABELS.length;

export default function WizardPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const { payload, reset } = useFoiaWizard();

  // THE SALESFORCE INTEGRATION POINT.
  // useGatewayMutation('foia.create') routes to:
  //   - MockGateway in dev (handler registered in app.tsx)
  //   - LwcCallbackGateway → Apex @AuraEnabled in production
  // The Apex method calls an Integration Procedure or creates the record directly.
  // React doesn't care which — it only calls mutate(payload).
  const { mutate: submitFoia, isPending: isSubmitting } = useGatewayMutation<
    FoiaPayload,
    { caseNumber: string }
  >('foia.create');

  function buildSteps(): StepInput[] {
    return STEP_LABELS.map((label, i) => {
      const n = i + 1;
      if (n < currentStep) return { label, status: 'complete' as const };
      if (n === currentStep) return { label, status: 'current' as const };
      return { label, status: 'incomplete' as const };
    });
  }

  const handleNext = () => setCurrentStep((s) => Math.min(s + 1, TOTAL_STEPS));
  const handleBack = () => setCurrentStep((s) => Math.max(s - 1, 1));

  function handleFinalSubmit() {
    // One call. The complete typed payload from the Zustand store.
    // Apex / Flow handles validation, duplicate detection, record creation,
    // notification emails — all of it. React just passes the data.
    submitFoia(payload, {
      onSuccess: (result) => {
        setSuccessMessage(`Case ${result.caseNumber} created successfully.`);
        reset();
        setCurrentStep(1);
        setModalOpen(false);
      },
      onError: () => {
        setModalOpen(false);
      },
    });
  }

  return (
    <div className="grid-container">
      <h1>FOIA Request Wizard</h1>
      <p style={{ color: '#71767a', marginTop: 0 }}>
        Step {currentStep} of {TOTAL_STEPS}
      </p>

      <StepIndicator steps={buildSteps()} counters headingLevel="h2" />

      {successMessage && (
        <Alert
          variant="success"
          heading="Request submitted"
          body={successMessage}
        />
      )}

      <div style={{ marginTop: '32px' }}>
        {currentStep === 1 && <StepResearch onNext={handleNext} />}
        {currentStep === 2 && <StepAgency onNext={handleNext} onBack={handleBack} />}
        {currentStep === 3 && <StepDraft onNext={handleNext} onBack={handleBack} />}
        {currentStep === 4 && (
          <StepReview
            onBack={handleBack}
            onSubmit={() => setModalOpen(true)}
            isSubmitting={isSubmitting}
          />
        )}
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        heading="Confirm submission"
        description="Once submitted, your request will be assigned to the agency's FOIA office for processing. You cannot edit the request after submission."
        footer={
          <div style={{ display: 'flex', gap: '12px' }}>
            <Button
              variant="default"
              label={isSubmitting ? 'Submitting…' : 'Confirm submission'}
              onClick={handleFinalSubmit}
              disabled={isSubmitting}
            />
            <Button
              variant="unstyled"
              label="Cancel"
              onClick={() => setModalOpen(false)}
              disabled={isSubmitting}
            />
          </div>
        }
      />
    </div>
  );
}
