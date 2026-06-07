import { useState } from 'react';
import { Toast } from '@gov-ido/gov-components';

export default function ToastPage() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Toast</h1>
      <button type="button" onClick={() => { setVisible(true); setDismissed(false); }}>
        Show toast
      </button>
      {visible && (
        <Toast
          message="Your application has been saved."
          severity="success"
          onDismiss={() => { setVisible(false); setDismissed(true); }}
        />
      )}
      <p data-testid="result">{dismissed ? 'Dismissed' : visible ? 'Visible' : 'Hidden'}</p>
    </main>
  );
}
