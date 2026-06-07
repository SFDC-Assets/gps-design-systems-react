import { useState } from 'react';
import { Drawer } from '@gov-ido/gov-components';

export default function DrawerPage() {
  const [open, setOpen] = useState(false);
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>Drawer</h1>
      <button type="button" id="open-drawer" onClick={() => setOpen(true)}>
        Open drawer
      </button>
      <Drawer open={open} onClose={() => setOpen(false)} heading="Drawer heading">
        <p>Drawer content goes here.</p>
        <button type="button" onClick={() => setOpen(false)}>Close from inside</button>
      </Drawer>
      <p data-testid="result">{open ? 'Open' : 'Closed'}</p>
    </main>
  );
}
