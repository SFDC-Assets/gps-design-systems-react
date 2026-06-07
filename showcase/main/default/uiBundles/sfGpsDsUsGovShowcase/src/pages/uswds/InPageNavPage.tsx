import { InPageNav } from '@sfgps-ds/react-uswds';

export default function InPageNavPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <InPageNav titleText="On this page" />
      <h1>InPageNav</h1>
      <section>
        <h2 id="overview">Overview</h2>
        <p>Program overview content goes here with enough text to make the page scrollable.</p>
      </section>
      <section>
        <h2 id="eligibility">Eligibility requirements</h2>
        <p>Who qualifies for this program. More content here.</p>
      </section>
      <section>
        <h2 id="apply">How to apply</h2>
        <p>Steps for submitting an application. More content here.</p>
      </section>
    </main>
  );
}
