import { Toggletip } from '@gov-ido/gov-components';

export default function ToggletipPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Toggletip</h1>
      <p>
        Your eligibility is calculated based on household size and income.{' '}
        <Toggletip
          label="More about eligibility calculation"
          content="We compare your household income to the federal poverty level guidelines updated annually."
        />
      </p>
    </main>
  );
}
