import { useState } from 'react';
import { CharacterCount } from '@sfgps-ds/react-uswds';

export default function CharacterCountPage() {
  const [inputValue, setInputValue] = useState('');
  const [textareaValue, setTextareaValue] = useState('');

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>CharacterCount</h1>

      <div style={{ maxWidth: '600px' }}>
        <CharacterCount
          label="Short bio"
          fieldName="bio"
          maxLength={25}
          value={inputValue}
          onChange={setInputValue}
          helpText="Enter a brief description."
        />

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
    </main>
  );
}
