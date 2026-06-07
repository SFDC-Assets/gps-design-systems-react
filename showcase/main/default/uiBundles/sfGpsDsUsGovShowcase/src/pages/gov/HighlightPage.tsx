import { Highlight } from '@gov-ido/gov-components';

export default function HighlightPage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Highlight</h1>
      <Highlight heading="Did you know?">
        Over 40 million Americans receive SNAP benefits each month.
      </Highlight>
      <div style={{ marginTop: '24px' }}>
        <Highlight color="primary">
          Applications are accepted year-round with no waitlist.
        </Highlight>
      </div>
    </main>
  );
}
