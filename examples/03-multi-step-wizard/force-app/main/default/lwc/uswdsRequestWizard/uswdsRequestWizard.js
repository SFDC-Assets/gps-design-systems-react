/*
 * Copyright (c) 2026, Salesforce GPS Accelerators.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Example 03 — Multi-Step Request Wizard
 *
 * A 3-step wizard: Topic selection → Details form → Review & Submit.
 * Demonstrates StepIndicator, conditional rendering per step,
 * SummaryBox review, Modal confirmation, and createRecord.
 */
import { LightningElement } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import BUNDLE from '@salesforce/resourceUrl/sfGpsDsUsGovReactBundle';

// The three step names shown in StepIndicator.
var STEPS = ['Topic', 'Details', 'Review'];

// Topic options shown as cards in Step 1.
var TOPICS = [
  { value: 'foia',       label: 'Freedom of Information',  description: 'Request government records.' },
  { value: 'benefits',   label: 'Benefits',                description: 'Questions about benefit eligibility.' },
  { value: 'complaint',  label: 'File a Complaint',        description: 'Report an issue or concern.' }
];

function makeFixture({ React, usGovReact, onSubmit }) {
  var StepIndicator = usGovReact.StepIndicator;
  var Card          = usGovReact.Card;
  var CardGroup     = usGovReact.CardGroup;
  var Input         = usGovReact.Input;
  var Textarea      = usGovReact.Textarea;
  var Button        = usGovReact.Button;
  var SummaryBox    = usGovReact.SummaryBox;
  var Modal         = usGovReact.Modal;
  var Alert         = usGovReact.Alert;

  return function RequestWizard(props) {
    // All wizard state lives here in React.
    // The LWC only needs to know about submission — it handles nothing else.
    var stepState     = React.useState(1);
    var step          = stepState[0];
    var setStep       = stepState[1];

    var topicState    = React.useState('');
    var topic         = topicState[0];
    var setTopic      = topicState[1];

    var subjectState  = React.useState('');
    var subject       = subjectState[0];
    var setSubject    = subjectState[1];

    var detailState   = React.useState('');
    var detail        = detailState[0];
    var setDetail     = detailState[1];

    var modalState    = React.useState(false);
    var modalOpen     = modalState[0];
    var setModalOpen  = modalState[1];

    // submitting, submitted, and errorMessage come from the LWC via props.
    var submitting    = props.submitting    || false;
    var submitted     = props.submitted     || false;
    var errorMessage  = props.errorMessage  || null;

    // Success screen — shown after the LWC sets submitted=true.
    if (submitted) {
      return React.createElement(Alert, { variant: 'success', heading: 'Request submitted' },
        React.createElement('p', null, 'Your request has been received. You will receive a confirmation email within 24 hours.')
      );
    }

    // ── Step 1: Topic Selection ─────────────────────────────────────────
    function renderStep1() {
      return React.createElement(
        'div',
        null,
        React.createElement('h2', null, 'What is your request about?'),

        // Render topic options as a card group.
        // Clicking a card sets the topic and advances to step 2.
        React.createElement(
          CardGroup,
          null,
          TOPICS.map(function(card, i) {
            var t = TOPICS[i];
            return React.createElement(
              'div',
              {
                key:     t.value,
                style:   {
                  cursor:  'pointer',
                  outline: topic === t.value ? '3px solid #005ea2' : 'none',
                  borderRadius: '4px'
                },
                onClick: function() {
                  setTopic(t.value);
                  // Automatically advance to step 2 when a topic is selected.
                  setStep(2);
                }
              },
              React.createElement(Card, { header: t.label },
                React.createElement('p', null, t.description)
              )
            );
          })
        )
      );
    }

    // ── Step 2: Details Form ────────────────────────────────────────────
    function renderStep2() {
      return React.createElement(
        'div',
        null,
        React.createElement('h2', null, 'Describe your request'),
        React.createElement(Input, {
          label:     'Subject',
          fieldName: 'subject',
          value:     subject,
          required:  true,
          onChange:  function(val) { setSubject(val); }
        }),
        React.createElement(Textarea, {
          label:     'Details',
          fieldName: 'detail',
          value:     detail,
          required:  true,
          hint:      'Include any relevant dates, reference numbers, or names.',
          onChange:  function(val) { setDetail(val); }
        }),
        // Navigation buttons: Back and Next.
        React.createElement(
          'div',
          { style: { display: 'flex', gap: '16px', marginTop: '24px' } },
          React.createElement(Button, {
            label:   'Back',
            variant: 'outline',
            onClick: function() { setStep(1); }
          }),
          React.createElement(Button, {
            label:   'Review request',
            variant: 'primary',
            // Validate before advancing: both fields must be filled.
            onClick: function() {
              if (subject.trim() && detail.trim()) {
                setStep(3);
              } else {
                // Simple alert for now — a production implementation would
                // use ErrorSummary with field-level error messages.
                alert('Please fill in both Subject and Details before continuing.');
              }
            }
          })
        )
      );
    }

    // ── Step 3: Review & Submit ─────────────────────────────────────────
    function renderStep3() {
      var topicLabel = (TOPICS.find(function(t) { return t.value === topic; }) || {}).label || topic;

      return React.createElement(
        'div',
        null,
        React.createElement('h2', null, 'Review your request'),

        // SummaryBox shows the user what they entered before they commit.
        // Pass values as React children — never concatenate user input into HTML strings.
        React.createElement(SummaryBox, { heading: 'Request summary' },
          React.createElement('p', null, React.createElement('strong', null, 'Topic: '),   topicLabel),
          React.createElement('p', null, React.createElement('strong', null, 'Subject: '), subject),
          React.createElement('p', null, React.createElement('strong', null, 'Details: '), detail)
        ),

        React.createElement(
          'div',
          { style: { display: 'flex', gap: '16px', marginTop: '24px' } },
          React.createElement(Button, {
            label:   'Back',
            variant: 'outline',
            onClick: function() { setStep(2); }
          }),
          React.createElement(Button, {
            label:    submitting ? 'Submitting...' : 'Submit request',
            variant:  'primary',
            disabled: submitting,
            // Open a confirmation modal before submitting.
            onClick:  function() { setModalOpen(true); }
          })
        ),

        // Confirmation modal — shown when the user clicks Submit.
        React.createElement(Modal, {
          isOpen:      modalOpen,
          heading:     'Confirm submission',
          description: 'Are you ready to submit this request? You cannot edit it after submission.',
          onClose:     function() { setModalOpen(false); },
          footer: React.createElement(
            'div',
            { style: { display: 'flex', gap: '16px' } },
            React.createElement(Button, {
              label:   'Cancel',
              variant: 'outline',
              onClick: function() { setModalOpen(false); }
            }),
            React.createElement(Button, {
              label:   'Yes, submit',
              variant: 'primary',
              onClick: function() {
                setModalOpen(false);
                // Call the LWC-side submit handler with the form data.
                onSubmit({ topic: topic, subject: subject, detail: detail });
              }
            })
          )
        })
      );
    }

    // ── Main render ────────────────────────────────────────────────────
    return React.createElement(
      'div',
      null,

      // Submission error banner — shown when the LWC sets errorMessage.
      // The wizard store retains all field values so the user can fix and retry.
      errorMessage
        ? React.createElement(Alert, { variant: 'error', heading: 'Submission failed' },
            React.createElement('p', null, errorMessage)
          )
        : null,

      // StepIndicator shows progress at the top.
      // currentStep is 1-based to match the STEPS array index + 1.
      React.createElement(StepIndicator, {
        steps:       STEPS,
        currentStep: step
      }),

      // Render the appropriate step content based on current step number.
      step === 1 ? renderStep1() :
      step === 2 ? renderStep2() :
                   renderStep3()
    );
  };
}

export default class UswdsRequestWizard extends LightningElement {
  _fixture = null;
  _mount   = null;

  async connectedCallback() {
    var bundle     = await import(BUNDLE);
    var React      = bundle.React;
    var ReactDOM   = bundle.ReactDOM;
    var usGovReact = bundle.usGovReact;

    var self = this;
    function onSubmit(data) {
      self._handleSubmit(data);
    }

    this._fixture = this._fixture || makeFixture({ React: React, usGovReact: usGovReact, onSubmit: onSubmit });
    this._mount   = this.template.querySelector('c-sf-gps-ds-react-mount');
    this._mount.reactComponent = this._fixture;
    this._mount.reactProps     = { submitting: false, submitted: false, errorMessage: null };
    this._mount.reactRuntime   = { React: React, ReactDOM: ReactDOM, usGovReact: usGovReact };
  }

  async _handleSubmit(data) {
    this._mount.reactProps = { submitting: true, submitted: false, errorMessage: null };

    try {
      await createRecord({
        apiName: 'Case',
        fields: {
          Subject:     '[' + data.topic.toUpperCase() + '] ' + data.subject,
          Description: data.detail,
          Origin:      'Web'
        }
      });
      this._mount.reactProps = { submitting: false, submitted: true, errorMessage: null };
    } catch (err) {
      var msg = (err.body && err.body.message) ? err.body.message : 'Submission failed. Please try again.';
      // Pass the error back as a prop — the React component renders it as an Alert.
      // All form data is preserved so the user can fix and resubmit without re-entering.
      this._mount.reactProps = { submitting: false, submitted: false, errorMessage: msg };
    }
  }
}
