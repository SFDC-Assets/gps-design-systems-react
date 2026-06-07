import { useState } from 'react';
import { InputPrefixSuffix } from '@sfgps-ds/react-uswds';

export default function InputPrefixSuffixPage() {
  const [amountValue, setAmountValue] = useState('');

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>InputPrefixSuffix</h1>

      <section aria-label="Prefix input">
        <InputPrefixSuffix
          fieldName="amount"
          ariaLabel="Amount in dollars"
          prefix="$"
          type="number"
          placeholder="0.00"
          value={amountValue}
          onChange={setAmountValue}
        />
        <p data-testid="result">{amountValue}</p>
      </section>

      <section aria-label="Suffix input" style={{ marginTop: '32px' }}>
        <InputPrefixSuffix
          fieldName="weight"
          ariaLabel="Weight in pounds"
          suffix="lbs"
        />
      </section>

      <section aria-label="Both prefix and suffix" style={{ marginTop: '32px' }}>
        <InputPrefixSuffix
          fieldName="price"
          ariaLabel="Price in dollars"
          prefix="$"
          suffix=".00"
        />
      </section>
    </main>
  );
}
