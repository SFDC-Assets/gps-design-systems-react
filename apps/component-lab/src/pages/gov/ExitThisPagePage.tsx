import { ExitThisPage } from '@gov-ido/gov-components';

export default function ExitThisPagePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ExitThisPage</h1>
      <p>If you need to quickly leave this page, click the button below.</p>
      <ExitThisPage exitUrl="https://weather.gov" />
    </main>
  );
}
