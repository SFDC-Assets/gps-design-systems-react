import { useState } from 'react';
import { InputMask } from '@sfgps-ds/react-uswds';

export default function InputMaskPage() {
  const [phoneValue, setPhoneValue] = useState('');
  const [zipValue, setZipValue] = useState('');

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>InputMask</h1>

      <section aria-label="Phone mask">
        <InputMask
          fieldName="phone"
          label="Phone number"
          mask="___-___-____"
          inputMode="tel"
          maxLength={12}
          value={phoneValue}
          onChange={setPhoneValue}
        />
        <p data-testid="result">{phoneValue}</p>
      </section>

      <section aria-label="ZIP code mask" style={{ marginTop: '32px' }}>
        <InputMask
          fieldName="zip"
          label="ZIP code"
          mask="_____"
          inputMode="numeric"
          maxLength={5}
          pattern="[\d]{5}"
          value={zipValue}
          onChange={setZipValue}
        />
        <p data-testid="zip-value">{zipValue}</p>
      </section>

      <section aria-label="Disabled mask" style={{ marginTop: '32px' }}>
        <InputMask
          fieldName="disabled-mask"
          label="Disabled input"
          mask="___-___-____"
          disabled
        />
      </section>
    </main>
  );
}
