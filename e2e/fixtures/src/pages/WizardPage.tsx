/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useState } from 'react';
import {
  StepIndicator,
  Alert,
  Search,
  CardGroup,
  Card,
  ComboBox,
  Input,
  CharacterCount,
  Select,
  Checkbox,
  ErrorSummary,
  SummaryBox,
  Modal,
  Button,
} from '@sfgps-ds/react-uswds';
import type { StepInput } from '@sfgps-ds/react-uswds';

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

export default function WizardPage() {
  const [step, setStep] = useState(1);
  const [agency, setAgency] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [format, setFormat] = useState('');
  const [feeWaiver, setFeeWaiver] = useState(false);
  const [expedited, setExpedited] = useState(false);
  const [emailDelivery, setEmailDelivery] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  function buildSteps(): StepInput[] {
    const labels = ['Research', 'Agency', 'Draft', 'Review'];
    return labels.map((label, i) => {
      const stepNum = i + 1;
      if (stepNum < step) return { label, status: 'complete' as const };
      if (stepNum === step) return { label, status: 'current' as const };
      return { label, status: 'incomplete' as const };
    });
  }

  function handleNext() {
    if (step === 3) {
      if (!subject || !body) {
        setShowErrors(true);
        return;
      }
      setShowErrors(false);
    }
    setStep((s) => Math.min(s + 1, 4));
  }

  function handleBack() {
    setShowErrors(false);
    setStep((s) => Math.max(s - 1, 1));
  }

  const validationErrors = [];
  if (showErrors && !subject) {
    validationErrors.push({ message: 'Subject is required', fieldId: 'subject-field' });
  }
  if (showErrors && !body) {
    validationErrors.push({ message: 'Request body is required', fieldId: 'body-field' });
  }

  return (
    <div className="grid-container">
      <h1>FOIA Request Wizard</h1>

      <StepIndicator steps={buildSteps()} counters headingLevel="h2" />

      <div style={{ marginTop: '32px' }}>
        {step === 1 && (
          <div>
            <Alert
              variant="info"
              heading="Check public records first"
              headingLevel="h2"
              body="Many documents are already publicly available. Search existing records before filing a formal FOIA request to save time."
            />

            <div style={{ marginTop: '24px' }}>
              <Search
                fieldName="public-records"
                label="Search public records"
                onSearch={() => {}}
              />
            </div>

            <h2 style={{ marginTop: '32px' }}>Resources</h2>
            <CardGroup>
              <Card
                heading="FOIA Guide"
                headingLevel="h3"
                body="<p>Learn about the Freedom of Information Act, what records you can request, and how the process works.</p>"
              />
              <Card
                heading="Agency Directory"
                headingLevel="h3"
                body="<p>Browse all federal agencies and their FOIA contact information, including processing times.</p>"
              />
              <Card
                heading="FAQ"
                headingLevel="h3"
                body="<p>Answers to common questions about filing requests, fee waivers, and appeal procedures.</p>"
              />
            </CardGroup>

            <div style={{ marginTop: '24px' }}>
              <Button label="Next &#8594;" onClick={handleNext} />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <ComboBox
              fieldName="agency"
              label="Select agency"
              options={AGENCY_OPTIONS}
              value={agency}
              onChange={(val) => setAgency(val)}
            />

            <div style={{ marginTop: '16px' }}>
              <Alert
                variant="warning"
                heading="Single agency per request"
                body="You can only submit to one agency per request. If you need records from multiple agencies, submit separate requests."
              />
            </div>

            <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
              <Button variant="outline" label="&#8592; Back" onClick={handleBack} />
              <Button label="Next &#8594;" onClick={handleNext} />
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            {validationErrors.length > 0 && (
              <ErrorSummary
                heading="Please fix the following errors"
                errors={validationErrors}
              />
            )}

            <Input
              fieldName="subject"
              label="Subject"
              value={subject}
              onChange={setSubject}
              required
            />

            <div style={{ marginTop: '16px' }}>
              <CharacterCount
                fieldName="body"
                label="Request body"
                maxLength={2000}
                inputType="textarea"
                value={body}
                onChange={setBody}
              />
            </div>

            <div style={{ marginTop: '16px' }}>
              <Select
                fieldName="format"
                label="Preferred response format"
                options={FORMAT_OPTIONS}
                value={format}
                onChange={setFormat}
              />
            </div>

            <fieldset className="usa-fieldset" style={{ marginTop: '16px' }}>
              <legend className="usa-legend">Options</legend>
              <Checkbox
                fieldName="fee-waiver"
                label="Request fee waiver"
                value="fee-waiver"
                checked={feeWaiver}
                onChange={(d) => setFeeWaiver(d.checked)}
              />
              <Checkbox
                fieldName="expedited"
                label="Request expedited processing"
                value="expedited"
                checked={expedited}
                onChange={(d) => setExpedited(d.checked)}
              />
              <Checkbox
                fieldName="email-delivery"
                label="Deliver response via email"
                value="email-delivery"
                checked={emailDelivery}
                onChange={(d) => setEmailDelivery(d.checked)}
              />
            </fieldset>

            <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
              <Button variant="outline" label="&#8592; Back" onClick={handleBack} />
              <Button variant="secondary" label="Save draft" />
              <Button label="Next &#8594;" onClick={handleNext} />
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <SummaryBox heading="Your request">
              <ul className="usa-list">
                <li><strong>Agency:</strong> {agency || 'Not selected'}</li>
                <li><strong>Subject:</strong> {subject || 'Not provided'}</li>
                <li><strong>Body:</strong> {body ? `${body.slice(0, 100)}...` : 'Not provided'}</li>
                <li><strong>Format:</strong> {format || 'Not selected'}</li>
                <li><strong>Fee waiver:</strong> {feeWaiver ? 'Yes' : 'No'}</li>
                <li><strong>Expedited:</strong> {expedited ? 'Yes' : 'No'}</li>
              </ul>
            </SummaryBox>

            <div style={{ marginTop: '16px' }}>
              <Alert
                variant="info"
                heading="Estimated response time"
                body="Most agencies respond within 20 business days. Complex requests may take longer."
              />
            </div>

            <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
              <Button variant="outline" label="&#8592; Back" onClick={handleBack} />
              <Button variant="default" label="Submit" onClick={() => setModalOpen(true)} />
            </div>

            <Modal
              isOpen={modalOpen}
              onClose={() => setModalOpen(false)}
              heading="Confirm submission"
              description="Once submitted, your request will be assigned to the agency's FOIA office for processing. You cannot edit the request after submission."
              footer={
                <div style={{ display: 'flex', gap: '12px' }}>
                  <Button variant="default" label="Confirm submission" onClick={() => setModalOpen(false)} />
                  <Button variant="unstyled" label="Cancel" onClick={() => setModalOpen(false)} />
                </div>
              }
            />
          </div>
        )}
      </div>
    </div>
  );
}
