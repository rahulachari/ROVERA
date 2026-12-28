import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Minus, Plus } from 'lucide-react';
import { CONNECTIVITY, ROVERA } from '../data/rovera';
import PillButton from './PillButton';

// Per-landmark label alignment so zero callout boxes overlap at the default zoom
const PIN_LABELS: Record<string, { title: string; offsetClass: string }> = {
  strr: { title: 'STRR · 5 mins', offsetClass: 'pin-offset-right' },
  manipal: { title: 'Manipal Hospital · 10 mins', offsetClass: 'pin-offset-left' },
  foxconn: { title: 'Foxconn & ITIR · 12 mins', offsetClass: 'pin-offset-right-up' },
  kiadb: { title: 'KIADB Aerospace · 14 mins', offsetClass: 'pin-offset-bottom' },
  stonehill: { title: 'Stonehill Intl · 18 mins', offsetClass: 'pin-offset-left' },
  airport: { title: 'BLR Airport T2 · 15–20 mins', offsetClass: 'pin-offset-top' },
};

/**
 * Ultra-minimal monochrome Location section modeled on cielia.com/m/kyoto/:
 * - Clean sparse left column: only "Location", "North Bengaluru", and "open in google maps"
 * - Full-bleed monochrome OpenStreetMap street map (zero API key required)
 * - Crisp solid-black rectangular callout markers pinned to exact real GPS coordinates
 */
export default function LocationMap() {
  const [focusedId, setFocusedId] = useState<string>('rovera');
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const groupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [13.248, 77.62],
      zoom: 12,
      minZoom: 10,
      maxZoom: 17,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    groupRef.current = group;

    const bounds = L.latLngBounds([ROVERA.coords, ...CONNECTIVITY.map((c) => c.coords)]);
    map.fitBounds(bounds, { padding: [80, 90], maxZoom: 12 });

    return () => {
      map.remove();
      mapRef.current = null;
      groupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = groupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    // Flagship Rovera pin
    const roveraIcon = L.divIcon({
      className: 'cielia-pin-wrap',
      html: `<div class="cielia-pin cielia-pin--primary">
        <span class="cielia-pin__title">Rovera</span>
        <span class="cielia-pin__sub">Devanahalli–Doddaballapura Rd</span>
      </div>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    L.marker(ROVERA.coords, { icon: roveraIcon, zIndexOffset: 600 })
      .on('click', () => {
        setFocusedId('rovera');
        map.flyTo(ROVERA.coords, 14, { duration: 0.55 });
      })
      .addTo(group);

    CONNECTIVITY.forEach((item) => {
      const cfg = PIN_LABELS[item.id] || { title: item.shortLabel, offsetClass: '' };
      const isSelected = focusedId === item.id;
      const icon = L.divIcon({
        className: 'cielia-pin-wrap',
        html: `<div class="cielia-pin ${cfg.offsetClass} ${isSelected ? 'is-selected' : ''}">
          <span class="cielia-pin__title">${cfg.title}</span>
          <span class="cielia-pin__sub">${item.distance}</span>
        </div>`,
        iconSize: [0, 0],
        iconAnchor: [0, 0],
      });

      L.marker(item.coords, { icon, zIndexOffset: isSelected ? 500 : 120 })
        .on('click', () => {
          setFocusedId(item.id);
          map.flyTo(item.coords, 13, { duration: 0.55 });
        })
        .addTo(group);
    });
  }, [focusedId]);

  return (
    <section id="location" className="cielia-location" aria-label="Rovera location map">
      <aside className="cielia-sidebar">
        <div>
          <h2 className="cielia-title">Location</h2>
          <p className="cielia-subtitle">North Bengaluru</p>
        </div>

        <div className="cielia-address-wrap">
          <PillButton
            variant="light"
            href={ROVERA.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cielia-maps-btn"
          >
            open in google maps
          </PillButton>
        </div>
      </aside>

      <div className="cielia-map-wrap">
        <div ref={mapContainerRef} className="cielia-map" />

        <div className="cielia-zoom-controls" role="group" aria-label="Map zoom controls">
          <button
            type="button"
            className="cielia-zoom-btn"
            aria-label="Zoom in"
            onClick={() => mapRef.current?.zoomIn()}
          >
            <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="cielia-zoom-btn"
            aria-label="Zoom out"
            onClick={() => mapRef.current?.zoomOut()}
          >
            <Minus size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
