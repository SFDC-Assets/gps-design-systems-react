import { Section } from '@sfgps-ds/react-uswds';

export default function SectionPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Section</h1>
      <Section>
        <h2>Default section</h2>
        <p>Section with default (white) background.</p>
      </Section>
      <Section background="base-lightest">
        <h2>Light background section</h2>
        <p>Section with a light gray background.</p>
      </Section>
    </main>
  );
}
