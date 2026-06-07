import { useState } from 'react';
import { IntakeFlyout } from '@gov-ido/gov-components';

export default function IntakeFlyoutPage() {
  const [open, setOpen] = useState(false);
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>IntakeFlyout</h1>
      <button type="button" id="open-flyout" onClick={() => setOpen(true)}>
        Open intake flyout
      </button>
      <IntakeFlyout
        open={open}
        onClose={() => setOpen(false)}
        heading="Start your application"
      >
        <p>Complete this short form to begin your application for benefits.</p>
        <button type="button" className="usa-button" onClick={() => setOpen(false)}>Continue to full form</button>
      </IntakeFlyout>
      <p data-testid="result">{open ? 'Open' : 'Closed'}</p>
    </main>
  );
}
