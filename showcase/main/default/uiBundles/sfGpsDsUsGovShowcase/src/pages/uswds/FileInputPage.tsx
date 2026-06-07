import { useState } from 'react';
import { FileInput } from '@sfgps-ds/react-uswds';

export default function FileInputPage() {
  const [validationError, setValidationError] = useState('');

  function handleValidationError(rejectedNames: string[]) {
    setValidationError(rejectedNames.join(', '));
  }

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>FileInput</h1>

      <section aria-label="Basic file input">
        <FileInput
          fieldName="document"
          label="Upload document"
          helpText="PDF or Word only"
          accept=".pdf,.doc,.docx"
          onChange={() => {}}
          onValidationError={handleValidationError}
        />
      </section>

      <p data-testid="result">{validationError}</p>

      <section aria-label="Multiple files" style={{ marginTop: '32px' }}>
        <FileInput
          fieldName="multi-docs"
          label="Upload multiple files"
          multiple
          onChange={() => {}}
        />
      </section>

      <section aria-label="Disabled file input" style={{ marginTop: '32px' }}>
        <FileInput
          fieldName="disabled-doc"
          label="Upload (disabled)"
          disabled
        />
      </section>
    </main>
  );
}
