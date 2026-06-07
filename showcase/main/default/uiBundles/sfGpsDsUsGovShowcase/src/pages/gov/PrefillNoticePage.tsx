import { PrefillNotice } from '@gov-ido/gov-components';

export default function PrefillNoticePage() {
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>PrefillNotice</h1>
      <PrefillNotice
        message="We've pre-filled some fields using your previously saved information. Please review and update anything that has changed."
        source="Your last application (March 2025)"
      />
    </main>
  );
}
