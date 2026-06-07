import { Hero } from '@sfgps-ds/react-uswds';

export default function HeroPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Hero</h1>
      <Hero
        callout="Welcome"
        heading="Find government services"
        paragraph="Access the programs and benefits you need from one place."
        buttonText="Get started"
        buttonHref="#start"
      />
      <p data-testid="result">Rendered</p>
    </main>
  );
}
