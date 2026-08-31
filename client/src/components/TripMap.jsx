import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { MapPinned } from 'lucide-react';
import { isValidCoord } from '@/utils/geo';

const HYDERABAD = [17.385, 78.4867];

function pinIcon(color, size = 14) {
  return L.divIcon({
    className: 'rw-map-pin',
    html: `<span style="display:block;width:${size}px;height:${size}px;border-radius:9999px;background:${color};border:2px solid white;box-shadow:0 1px 6px rgba(15,23,42,0.35)"></span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function destroyMap(map, container) {
  if (map) {
    map.off();
    map.remove();
  }
  if (container) {
    container._leaflet_id = undefined;
    container.innerHTML = '';
  }
}

export default function TripMap({
  points = [],
  showLine = false,
  className = 'h-72',
  emptyMessage = 'Map appears when coordinates are available. Missing lat/lng will never crash this view.',
  autoFit = true,
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const fittedRef = useRef(false);
  const valid = points.filter((point) => isValidCoord(point?.lat, point?.lng));
  const signature = valid
    .map((point) => [point.kind, point.lat, point.lng, point.label, point.color, point.size].join(':'))
    .join('|');

  useEffect(() => {
    fittedRef.current = false;
  }, [autoFit]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || valid.length === 0) {
      return undefined;
    }

    destroyMap(mapRef.current, container);
    mapRef.current = null;

    const map = L.map(container, { scrollWheelZoom: true });
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
    }).addTo(map);

    valid.forEach((point) => {
      L.marker([point.lat, point.lng], {
        icon: pinIcon(point.color || '#4f46e5', point.size || 14),
        zIndexOffset: point.kind === 'driver' ? 1000 : 0,
      })
        .bindPopup(point.label || point.kind || '')
        .addTo(map);
    });

    const line = showLine
      ? valid.filter((point) => point.kind !== 'driver').map((point) => [point.lat, point.lng])
      : [];
    if (line.length >= 2) {
      L.polyline(line, { color: '#4f46e5', weight: 4 }).addTo(map);
    }

    const shouldFit = autoFit !== false && !(autoFit === 'once' && fittedRef.current);
    if (shouldFit) {
      if (valid.length === 1) {
        map.setView([valid[0].lat, valid[0].lng], 13);
      } else {
        map.fitBounds(
          L.latLngBounds(valid.map((point) => [point.lat, point.lng])),
          { padding: [36, 36], maxZoom: 14 }
        );
      }
      fittedRef.current = true;
    } else if (!map.getZoom()) {
      map.setView(HYDERABAD, 11);
    }

    const resize = window.setTimeout(() => map.invalidateSize(), 80);

    return () => {
      window.clearTimeout(resize);
      destroyMap(map, container);
      if (mapRef.current === map) mapRef.current = null;
    };
  }, [signature, showLine, autoFit]);

  if (valid.length === 0) {
    return (
      <div
        className={`flex ${className} flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-200 bg-neutral-50 text-center`}
      >
        <MapPinned className="h-6 w-6 text-neutral-400" aria-hidden="true" />
        <p className="mt-2 max-w-xs px-4 text-sm text-neutral-500">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={`${className} overflow-hidden rounded-2xl border border-neutral-200 shadow-soft`}>
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}
