import { useState } from 'react';
import { ButtonGroup } from '@sfgps-ds/react-uswds';

export default function ButtonGroupPage() {
  const [last, setLast] = useState('');
  const items = [
    { label: 'Previous', onClick: () => setLast('Previous') },
    { label: 'Cancel', onClick: () => setLast('Cancel'), variant: 'unstyled' as const },
    { label: 'Continue', onClick: () => setLast('Continue') },
  ];
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>ButtonGroup</h1>
      <ButtonGroup items={items} />
      <p data-testid="result">{last ? `Clicked: ${last}` : 'None clicked'}</p>
    </main>
  );
}
