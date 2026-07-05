/*
 * Copyright (c) 2026, Salesforce Shannon Schupbach.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 *
 * Example 01 — Read-Only Record Display
 *
 * Displays a single Contact record using the @wire(getRecord) adapter.
 * Demonstrates the correct pattern for passing Salesforce wire data
 * to USWDS React components through the LWR bridge.
 */
import { LightningElement, api, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import BUNDLE from '@salesforce/resourceUrl/sfGpsDsUsGovReactBundle';

// Declare field references as constants at the top of the file.
// This is the Salesforce-recommended pattern — it ensures the field names
// are tracked by the tooling and will error at deploy time if they don't exist,
// rather than silently failing at runtime.
const NAME_FIELD  = 'Contact.Name';
const EMAIL_FIELD = 'Contact.Email';
const PHONE_FIELD = 'Contact.Phone';
const TITLE_FIELD = 'Contact.Title';

// makeFixture is defined outside the LWC class because it is a plain function,
// not an LWC method. It receives the React runtime and returns a React component.
// We cannot import React at the top of the file because LWC's module resolver
// cannot find npm packages — React is loaded dynamically from the static resource.
function makeFixture({ React, usGovReact }) {
  // Destructure just the components we need. This is equivalent to:
  // import { SummaryBox, Alert, Tag } from '@sfgps-ds/react-uswds';
  // but done at runtime after the bundle loads.
  var SummaryBox = usGovReact.SummaryBox;
  var Alert     = usGovReact.Alert;
  var Tag       = usGovReact.Tag;

  // Return a React component function. This is what React will call to render the UI.
  // The `contact` prop is passed from the LWC layer via this._mount.reactProps.
  return function ContactDetail(props) {
    var contact = props.contact;
    var error   = props.error;

    // Show an error alert if the wire adapter returned an error.
    // Pass the message as a React child — never concatenate record/wire data into
    // an HTML string, which would allow XSS if the value contains markup.
    if (error) {
      return React.createElement(Alert, {
        variant: 'error',
        heading: 'Could not load contact'
      }, React.createElement('p', null, error));
    }

    // Show a loading state while the wire adapter is fetching data.
    // The LWC sets contact=null initially; it is replaced once wire data arrives.
    if (!contact) {
      return React.createElement(Alert, {
        variant: 'info',
        heading: 'Loading contact...'
      });
    }

    // Render the contact data using USWDS components.
    return React.createElement(
      'div',
      null,

      // SummaryBox displays key facts in a highlighted box.
      // Pass field values as React children so React text-escapes them — never
      // build HTML strings by concatenating record data (XSS risk).
      React.createElement(SummaryBox, { heading: contact.name },
        contact.email
          ? React.createElement('p', null, React.createElement('strong', null, 'Email: '), contact.email)
          : null,
        contact.phone
          ? React.createElement('p', null, React.createElement('strong', null, 'Phone: '), contact.phone)
          : null
      ),

      // Tag shows the contact's job title as a badge below the summary box.
      // Only render it if the title field has a value.
      contact.title
        ? React.createElement('div', { style: { marginTop: '8px' } },
            React.createElement(Tag, { label: contact.title })
          )
        : null
    );
  };
}

export default class UswdsContactDetail extends LightningElement {
  // @api makes recordId settable from outside this component.
  // In Experience Cloud, the page automatically sets it when the URL contains a record ID.
  // In Experience Builder's property panel, you can also set it manually for testing.
  @api recordId;

  // Private fields — not exposed to parent components.
  _fixture = null;  // the React component function returned by makeFixture
  _mount   = null;  // reference to the bridge LWC element

  // @wire automatically calls getRecord whenever recordId changes.
  // The $ prefix on '$recordId' means "reactively re-run this wire call
  // whenever this.recordId changes" — you do not need to call it manually.
  @wire(getRecord, { recordId: '$recordId', fields: [NAME_FIELD, EMAIL_FIELD, PHONE_FIELD, TITLE_FIELD] })
  wiredRecord({ error, data }) {
    if (data) {
      // IMPORTANT: always use getFieldValue() to extract field values from wire data.
      // Never access data.fields.Name.value directly — that bypasses the wire caching
      // layer and can produce stale or missing values.
      var contact = {
        name:  getFieldValue(data, NAME_FIELD)  || '',
        email: getFieldValue(data, EMAIL_FIELD) || '',
        phone: getFieldValue(data, PHONE_FIELD) || '',
        title: getFieldValue(data, TITLE_FIELD) || ''
      };
      // Pass the plain object to React by updating reactProps on the bridge.
      // The bridge calls ReactDOM.root.render() with the new props, re-rendering the UI.
      this._updateReact({ contact: contact, error: null });
    } else if (error) {
      var msg = (error.body && error.body.message) ? error.body.message : 'Unknown error';
      this._updateReact({ contact: null, error: msg });
    }
  }

  async connectedCallback() {
    // Dynamically import the pre-built ESM bundle from the static resource.
    // This is async because the bundle is a large file — we don't want to block
    // the LWC from connecting to the page while waiting for it to download.
    var bundle = await import(BUNDLE);
    var React     = bundle.React;
    var ReactDOM  = bundle.ReactDOM;
    var usGovReact = bundle.usGovReact;

    // Create the React component function. We store it so we only call makeFixture once —
    // calling it again would create a new function reference and cause React to unmount
    // and remount the entire tree, losing all internal state.
    this._fixture = this._fixture || makeFixture({ React: React, usGovReact: usGovReact });

    // Get a reference to the bridge LWC element.
    // this.template.querySelector searches within this component's shadow DOM only —
    // not the whole page. This is required; do NOT use document.querySelector here.
    this._mount = this.template.querySelector('c-sf-gps-ds-react-mount');

    // Pass the React component and an empty initial props to the bridge.
    this._mount.reactComponent = this._fixture;
    this._mount.reactProps     = { contact: null, error: null };

    // Setting reactRuntime last is a convention — it triggers the bridge to mount React.
    // The bridge handles both orderings (runtime before or after renderedCallback),
    // but setting it last makes the intent clearer.
    this._mount.reactRuntime = { React: React, ReactDOM: ReactDOM, usGovReact: usGovReact };
  }

  // Called by the wire handler to update the React tree with new data.
  // Setting reactProps triggers a React re-render with the new values.
  _updateReact(props) {
    if (this._mount) {
      this._mount.reactProps = props;
    }
  }
}
