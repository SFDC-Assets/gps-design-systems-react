/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Example 02 — Create Record Form
 *
 * A form that creates a Salesforce Case record.
 * Demonstrates controlled inputs, ErrorSummary, createRecord,
 * error handling, and success state.
 */
import { LightningElement } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import BUNDLE from '@salesforce/resourceUrl/sfGpsDsUsGovReactBundle';

function makeFixture({ React, usGovReact, onSubmit }) {
  var Input        = usGovReact.Input;
  var Textarea     = usGovReact.Textarea;
  var Select       = usGovReact.Select;
  var Button       = usGovReact.Button;
  var ErrorSummary = usGovReact.ErrorSummary;
  var Alert        = usGovReact.Alert;

  var PRIORITY_OPTIONS = [
    { value: '',         label: '-- Select priority --' },
    { value: 'Low',      label: 'Low'      },
    { value: 'Medium',   label: 'Medium'   },
    { value: 'High',     label: 'High'     },
    { value: 'Critical', label: 'Critical' }
  ];

  return function CaseForm(props) {
    // React.useState stores a value and gives you a function to update it.
    // When you call the update function, React re-renders this component.
    // Format: var [currentValue, updateFunction] = React.useState(initialValue);
    var subjectState    = React.useState('');
    var subject         = subjectState[0];
    var setSubject      = subjectState[1];

    var descState       = React.useState('');
    var description     = descState[0];
    var setDescription  = descState[1];

    var priorityState   = React.useState('');
    var priority        = priorityState[0];
    var setPriority     = priorityState[1];

    // submitting and submitted come from props (set by the LWC layer after createRecord call).
    // errors also comes from props — Salesforce field errors extracted by the LWC.
    var submitting = props.submitting || false;
    var submitted  = props.submitted  || false;
    var errors     = props.errors     || [];

    // Show success state after the record was created.
    if (submitted) {
      return React.createElement(
        'div',
        null,
        React.createElement(Alert, {
          variant: 'success',
          heading: 'Request submitted',
          body: '<p>Your case has been created. A representative will contact you within 2 business days.</p>'
        }),
        React.createElement(Button, {
          label:   'Submit another request',
          variant: 'outline',
          // onClick resets the form by clearing local state AND telling the LWC to reset its props.
          onClick: function() {
            setSubject('');
            setDescription('');
            setPriority('');
            onSubmit({ reset: true });
          }
        })
      );
    }

    return React.createElement(
      'form',
      {
        // Prevent the default HTML form submission (which would navigate the page).
        // We handle submission ourselves by calling the onSubmit callback.
        onSubmit: function(e) {
          e.preventDefault();
          onSubmit({ subject: subject, description: description, priority: priority });
        }
      },

      // ErrorSummary appears at the top of the form when there are server-side errors.
      // Each error object has { id, message } — the id is used to focus the offending field.
      errors.length > 0
        ? React.createElement(ErrorSummary, { errors: errors })
        : null,

      // Subject field — required.
      // errorMessage comes from the errors array when the subject field has an error.
      React.createElement(Input, {
        label:        'Subject',
        fieldName:    'subject',
        value:        subject,
        required:     true,
        errorMessage: errors.find(function(e) { return e.id === 'Subject'; })
                        ? errors.find(function(e) { return e.id === 'Subject'; }).message
                        : '',
        // onChange receives the new string value directly (not an event object).
        // This is the controlled input pattern: we store the value in state and pass it back.
        onChange: function(val) { setSubject(val); }
      }),

      // Description textarea — required.
      React.createElement(Textarea, {
        label:     'Description',
        fieldName: 'description',
        value:     description,
        required:  true,
        onChange:  function(val) { setDescription(val); }
      }),

      // Priority dropdown.
      React.createElement(Select, {
        label:     'Priority',
        fieldName: 'priority',
        options:   PRIORITY_OPTIONS,
        value:     priority,
        onChange:  function(val) { setPriority(val); }
      }),

      // Submit button — disabled while the Salesforce API call is in progress.
      React.createElement(Button, {
        label:   submitting ? 'Submitting...' : 'Submit request',
        variant: 'primary',
        type:    'submit',
        disabled: submitting
      })
    );
  };
}

export default class UswdsCaseForm extends LightningElement {
  _fixture = null;
  _mount   = null;

  async connectedCallback() {
    var bundle     = await import(BUNDLE);
    var React      = bundle.React;
    var ReactDOM   = bundle.ReactDOM;
    var usGovReact = bundle.usGovReact;

    // The onSubmit callback is defined here in the LWC class because
    // createRecord is a Salesforce LWC API — it is not available inside
    // the React fixture. The LWC handles Salesforce; React handles UI.
    var self = this;
    function onSubmit(data) {
      // Handle the "reset" signal from the success state's "Submit another" button.
      if (data.reset) {
        self._mount.reactProps = { submitting: false, submitted: false, errors: [] };
        return;
      }
      self._handleSubmit(data);
    }

    this._fixture = this._fixture || makeFixture({ React: React, usGovReact: usGovReact, onSubmit: onSubmit });
    this._mount   = this.template.querySelector('c-sf-gps-ds-react-mount');
    this._mount.reactComponent = this._fixture;
    this._mount.reactProps     = { submitting: false, submitted: false, errors: [] };
    this._mount.reactRuntime   = { React: React, ReactDOM: ReactDOM, usGovReact: usGovReact };
  }

  async _handleSubmit(data) {
    // Tell React to show the loading state immediately.
    this._mount.reactProps = { submitting: true, submitted: false, errors: [] };

    try {
      // createRecord creates a new Salesforce record from a plain fields object.
      // We pass Origin: 'Web' so the Case appears in the Web channel queue.
      await createRecord({
        apiName: 'Case',
        fields: {
          Subject:     data.subject,
          Description: data.description,
          Priority:    data.priority || 'Medium',
          Origin:      'Web'
        }
      });

      // Tell React to show the success state.
      this._mount.reactProps = { submitting: false, submitted: true, errors: [] };

    } catch (err) {
      // Extract field-level errors from the Salesforce error response.
      // The error shape is: err.body.output.fieldErrors = { FieldName: [{ message }] }
      var errors = [];
      if (err.body && err.body.output && err.body.output.fieldErrors) {
        var fieldErrors = err.body.output.fieldErrors;
        Object.keys(fieldErrors).forEach(function(fieldName) {
          fieldErrors[fieldName].forEach(function(fe) {
            errors.push({ id: fieldName, message: fe.message });
          });
        });
      }
      // If no field-level errors, show the top-level message.
      if (errors.length === 0) {
        var msg = (err.body && err.body.message) ? err.body.message : 'Submission failed. Please try again.';
        errors.push({ id: 'general', message: msg });
      }

      // Pass errors back to React. The form will show ErrorSummary.
      this._mount.reactProps = { submitting: false, submitted: false, errors: errors };
    }
  }
}
