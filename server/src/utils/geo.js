function toRad(value) {
  return (value * Math.PI) / 180;
}

function haversineKm(from, to) {
  const earthKm = 6371;
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * earthKm * Math.asin(Math.min(1, Math.sqrt(a)));
}

function estimateMinutes(distanceKm, extraStops = 0) {
  const urbanKmh = 22;
  return Math.max(8, Math.round((distanceKm / urbanKmh) * 60) + extraStops * 3);
}

function pathDistanceKm(points) {
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += haversineKm(points[i - 1], points[i]);
  }
  return Number(total.toFixed(2));
}

function nearestNeighborStops(origin, stops, destination) {
  const remaining = [...stops];
  const ordered = [];
  let cursor = origin;

  while (remaining.length) {
    let bestIndex = 0;
    let bestDistance = Infinity;
    remaining.forEach((stop, index) => {
      const distance = haversineKm(cursor, stop);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = index;
      }
    });
    const next = remaining.splice(bestIndex, 1)[0];
    ordered.push({ ...next, order: ordered.length + 1 });
    cursor = next;
  }

  const points = [origin, ...ordered, destination];
  return { orderedStops: ordered, distanceKm: pathDistanceKm(points) };
}

module.exports = { haversineKm, estimateMinutes, pathDistanceKm, nearestNeighborStops };
