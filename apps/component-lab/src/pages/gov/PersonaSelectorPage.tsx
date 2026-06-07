import { useState } from 'react';
import { PersonaSelector } from '@gov-ido/gov-components';

const PERSONAS = [
  { id: 'family', label: 'Family with children', description: 'Households with one or more children under 18.' },
  { id: 'senior', label: 'Senior adult', description: 'Adults aged 60 or older.' },
  { id: 'veteran', label: 'Veteran', description: 'Current or former U.S. military service members.' },
  { id: 'disability', label: 'Person with a disability', description: 'Individuals with a qualifying disability.' },
];

export default function PersonaSelectorPage() {
  const [selected, setSelected] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>PersonaSelector</h1>
      <PersonaSelector
        personas={PERSONAS}
        mode="filter"
        selectedId={selected}
        onSelect={(p) => setSelected(p.id)}
      />
      <p data-testid="result">{selected ? `Selected: ${selected}` : 'None selected'}</p>
    </main>
  );
}
