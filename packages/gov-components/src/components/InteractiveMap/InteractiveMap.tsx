import { useState } from 'react';

export interface MapMarker {
  id: string;
  label: string;
  lat: number;
  lng: number;
  description?: string;
}

export interface MapRegion {
  id: string;
  label: string;
  path: string;
}

export interface InteractiveMapProps {
  markers?: MapMarker[];
  regions?: MapRegion[];
  showSearch?: boolean;
  showUserLocation?: boolean;
  onSearch?: (query: string) => void;
  onMarkerClick?: (marker: MapMarker) => void;
  label?: string;
  className?: string;
}

export function InteractiveMap({
  markers = [],
  regions: _regions,
  showSearch,
  showUserLocation,
  onSearch,
  onMarkerClick,
  label = 'Interactive map',
  className,
}: InteractiveMapProps) {
  const [searchQuery, setSearchQuery] = useState('');

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch?.(searchQuery);
  }

  return (
    <div
      className={['usa-interactive-map', className].filter(Boolean).join(' ')}
      role="application"
      aria-label={label}
    >
      {showSearch && (
        <form role="search" aria-label="Search map" onSubmit={handleSearchSubmit}>
          <label htmlFor="map-search" className="usa-label">Search address</label>
          <input
            id="map-search"
            className="usa-input"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button type="submit" className="usa-button">Search</button>
        </form>
      )}

      {showUserLocation && (
        <button
          type="button"
          className="usa-button usa-button--outline"
          onClick={() => {/* geolocation */}}
        >
          Use my location
        </button>
      )}

      {/* Map container — in jsdom, Leaflet won't render, so we show accessible text list */}
      <div className="usa-interactive-map__canvas" aria-hidden="true">
        {/* Leaflet would mount here in real browser */}
      </div>

      {/* Accessible list of markers — serves as both screen reader list and no-JS fallback */}
      <ul className="usa-interactive-map__locations" aria-label="Map locations">
        {markers.map((marker) => (
          <li key={marker.id} className="usa-interactive-map__location">
            <button
              type="button"
              className="usa-interactive-map__marker-btn usa-button usa-button--unstyled"
              onClick={() => onMarkerClick?.(marker)}
            >
              {marker.label}
            </button>
            {marker.description && <span>: {marker.description}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
