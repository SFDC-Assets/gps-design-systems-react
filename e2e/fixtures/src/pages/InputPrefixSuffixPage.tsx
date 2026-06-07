import { useState } from 'react';
import { InputPrefixSuffix } from '@sfgps-ds/react-uswds';

export default function InputPrefixSuffixPage() {
  const [amountValue, setAmountValue] = useState('');

  return (
    <div style={{ padding: '24px' }}>
      <h1>InputPrefixSuffix fixture</h1>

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
        <p data-testid="amount-value">{amountValue}</p>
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

      <section aria-label="Small size" style={{ marginTop: '32px' }}>
        <InputPrefixSuffix
          fieldName="small-input"
          ariaLabel="Small input"
          prefix="$"
          size="sm"
        />
      </section>

      <section aria-label="Large size" style={{ marginTop: '32px' }}>
        <InputPrefixSuffix
          fieldName="large-input"
          ariaLabel="Large input"
          prefix="$"
          size="lg"
        />
      </section>

      <section aria-label="Disabled prefix" style={{ marginTop: '32px' }}>
        <InputPrefixSuffix
          fieldName="disabled-input"
          ariaLabel="Disabled input"
          prefix="$"
          disabled
        />
      </section>
    </div>
  );
}
