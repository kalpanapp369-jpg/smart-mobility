export function isValidCoord(lat, lng) {
  if (lat == null || lng == null || lat === '' || lng === '') return false;
  const parsedLat = Number(lat);
  const parsedLng = Number(lng);
  return Number.isFinite(parsedLat) && Number.isFinite(parsedLng);
}

export function emptyPlace() {
  return { label: '', lat: null, lng: null };
}

export function placeFromPreset(preset) {
  return { label: preset.label, lat: preset.lat, lng: preset.lng };
}

export function parseLatLng(text) {
  const match = String(text)
    .trim()
    .match(/^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/);
  if (!match) return null;
  const lat = Number(match[1]);
  const lng = Number(match[2]);
  if (!isValidCoord(lat, lng)) return null;
  return { lat, lng };
}

export async function geocodeLabel(query) {
  const q = query.trim();
  if (q.length < 3) return null;

  const parsed = parseLatLng(q);
  if (parsed) return { label: q, ...parsed };

  const url = new URL('https://nominatim.openstreetmap.org/search');
  url.searchParams.set('q', `${q}, Hyderabad`);
  url.searchParams.set('format', 'json');
  url.searchParams.set('limit', '1');

  const response = await fetch(url.toString(), {
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) return null;
  const results = await response.json();
  const first = results[0];
  if (!first) return null;
  return {
    label: first.display_name?.split(',').slice(0, 3).join(',').trim() || q,
    lat: Number(first.lat),
    lng: Number(first.lon),
  };
}

export function toApiPlace(place) {
  return {
    label: place.label.trim(),
    lat: Number(place.lat),
    lng: Number(place.lng),
  };
}

export function haversineKm(a, b) {
  if (!isValidCoord(a?.lat, a?.lng) || !isValidCoord(b?.lat, b?.lng)) return Infinity;
  const toRad = (deg) => (Number(deg) * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function stepToward(from, to, fraction = 0.3) {
  if (!isValidCoord(from?.lat, from?.lng) || !isValidCoord(to?.lat, to?.lng)) {
    return from && typeof from === 'object' ? { ...from } : { lat: null, lng: null };
  }
  const t = Math.min(1, Math.max(0.05, fraction));
  return {
    lat: Number(from.lat) + (Number(to.lat) - Number(from.lat)) * t,
    lng: Number(from.lng) + (Number(to.lng) - Number(from.lng)) * t,
  };
}

export function tripRoutePoints(trip) {
  if (!trip) return [];
  const stops = [...(trip.stops || [])]
    .filter(Boolean)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
  const points = [];
  if (isValidCoord(trip.origin?.lat, trip.origin?.lng)) {
    points.push({ ...trip.origin, kind: 'origin', color: '#059669', label: trip.origin.label });
  }
  stops.forEach((stop, index) => {
    if (isValidCoord(stop?.lat, stop?.lng)) {
      points.push({ ...stop, kind: `stop-${index}`, color: '#d97706', label: stop.label });
    }
  });
  if (isValidCoord(trip.destination?.lat, trip.destination?.lng)) {
    points.push({
      ...trip.destination,
      kind: 'destination',
      color: '#4f46e5',
      label: trip.destination.label,
    });
  }
  return points;
}

export function remainingStops(trip) {
  if (!trip) return [];
  const stops = [...(trip.stops || [])]
    .filter(Boolean)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
  const list = [];
  stops.forEach((stop, index) => {
    if (isValidCoord(stop?.lat, stop?.lng)) {
      list.push({ ...stop, kind: `stop-${index}`, label: stop.label });
    }
  });
  if (isValidCoord(trip.destination?.lat, trip.destination?.lng)) {
    list.push({ ...trip.destination, kind: 'destination', label: trip.destination.label });
  }
  return list;
}

