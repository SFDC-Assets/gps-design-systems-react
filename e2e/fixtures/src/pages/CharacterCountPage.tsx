/*
 * Copyright (c) 2026, salesforce.com, inc.
 * All rights reserved.
 * Licensed under the Apache License, Version 2.0.
 */
import { useState } from 'react';
import { CharacterCount } from '@sfgps-ds/react-uswds';

export default function CharacterCountPage() {
  const [inputValue, setInputValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');

  return (
    <div style={{ maxWidth: '600px', padding: '24px' }}>
      <h1>CharacterCount fixture</h1>

      {/* Input variant */}
      <CharacterCount
        label="Short bio"
        fieldName="bio"
        maxLength={25}
        value={inputValue}
        onChange={setInputValue}
        helpText="Enter a brief description."
      />

      {/* Textarea variant */}
      <div style={{ marginTop: '32px' }}>
        <CharacterCount
          label="Long bio"
          fieldName="long-bio"
          inputType="textarea"
          maxLength={50}
          value={textareaValue}
          onChange={setTextareaValue}
        />
      </div>
    </div>
  );
}
