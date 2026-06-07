import { useState } from 'react';
import { InteractiveMap } from '@gov-ido/gov-components';

const MARKERS = [
  { id: 'm1', lat: 38.9, lng: -77.0, label: 'DC Benefits Office', address: '500 K St NW, Washington DC' },
  { id: 'm2', lat: 38.85, lng: -77.05, label: 'Arlington Office', address: '2100 Clarendon Blvd, Arlington VA' },
];

export default function InteractiveMapPage() {
  const [selected, setSelected] = useState('');
  return (
    <main id="main-content" style={{ padding: '24px' }}>
      <h1>InteractiveMap</h1>
      <InteractiveMap
        markers={MARKERS}
        center={{ lat: 38.9, lng: -77.0 }}
        zoom={11}
        onMarkerClick={(marker) => setSelected(marker.label)}
        ariaLabel="Benefits office locations"
      />
      <p data-testid="result">{selected ? `Selected: ${selected}` : 'No marker selected'}</p>
    </main>
  );
}
