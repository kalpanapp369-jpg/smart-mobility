const { nearestNeighborStops, estimateMinutes, haversineKm } = require('../utils/geo');

function averageDelay(historicalContext = []) {
  if (!historicalContext.length) return 8;
  const total = historicalContext.reduce((sum, item) => sum + (item.delayMinutes || 0), 0);
  return Math.round(total / historicalContext.length);
}

function generateRouteOptimizationFallback(tripData, historicalContext) {
  const origin = tripData.origin;
  const destination = tripData.destination;
  const stops = tripData.stops || [];
  const originalPoints = [origin, ...stops, destination];
  const originalKm = originalPoints.reduce((sum, point, index) => {
    if (index === 0) return 0;
    return sum + haversineKm(originalPoints[index - 1], point);
  }, 0);

  const { orderedStops, distanceKm } = nearestNeighborStops(origin, stops, destination);
  const delay = averageDelay(historicalContext);
  const estimatedDurationMin = estimateMinutes(distanceKm, orderedStops.length) + Math.round(delay * 0.35);
  const originalMin = estimateMinutes(originalKm, stops.length) + Math.round(delay * 0.5);
  const timeSavedMin = Math.max(0, originalMin - estimatedDurationMin);

  return {
    source: 'fallback',
    optimizedStops: orderedStops,
    estimatedDurationMin,
    timeSavedMin,
    distanceKm,
    reasoning:
      'Heuristic nearest-neighbor ordering with urban average speed. Historical delays were added as a buffer because the AI service was unavailable.',
  };
}

function predictDisruptionRiskFallback(tripData, historicalContext) {
  const delay = averageDelay(historicalContext);
  const highShare = historicalContext.filter((item) => item.congestionLevel === 'high').length;
  let level = 'low';
  if (delay >= 20 || highShare >= 4) level = 'high';
  else if (delay >= 10 || highShare >= 2) level = 'medium';

  const hour = new Date(tripData.scheduledTime || Date.now()).getHours();
  const peak = hour >= 8 && hour <= 10 || hour >= 17 && hour <= 20;

  return {
    source: 'fallback',
    level: peak && level === 'low' ? 'medium' : level,
    reason: peak
      ? `Peak-hour travel around ${hour}:00 plus an average historical delay of ${delay} minutes on similar Hyderabad corridors.`
      : `Average historical delay of ${delay} minutes on comparable routes, with ${highShare} high-congestion logs.`,
    confidence: historicalContext.length ? 0.55 : 0.35,
  };
}

function generatePersonalizedRecommendationFallback(userTripHistory = []) {
  const delays = userTripHistory.map((item) => item.delayMinutes || 0);
  const avg = delays.length ? Math.round(delays.reduce((a, b) => a + b, 0) / delays.length) : 10;
  const fridayBias = userTripHistory.some((item) => new Date(item.scheduledTime).getDay() === 5);

  const suggestions = [
    {
      title: 'Leave a little earlier',
      detail: `Your recent trips ran about ${avg} minutes behind plan. Depart ${Math.max(10, avg)} minutes earlier on busy weekdays.`,
    },
    {
      title: 'Avoid the usual delay corridor',
      detail:
        'When heading toward HITEC City or the airport, prefer Gachibowli / ORR rather than inner-city arterials during 8–10am.',
    },
  ];

  if (fridayBias) {
    suggestions.push({
      title: 'Friday buffer',
      detail: 'Friday evenings show extra delay in your history. Add a 15-minute buffer after 5pm.',
    });
  } else {
    suggestions.push({
      title: 'Bundle short hops',
      detail: 'Combine nearby stops into one outing to cut idle time in congestion.',
    });
  }

  return { source: 'fallback', suggestions: suggestions.slice(0, 3) };
}

function generateFleetSummaryFallback(fleetData = [], tripsToday = []) {
  const total = fleetData.length || 1;
  const onTrip = fleetData.filter((item) => item.status === 'on_trip').length;
  const utilizationPct = Math.round((onTrip / total) * 100);
  const riskTrips = tripsToday.filter((trip) => ['delayed', 'in_progress'].includes(trip.status)).length;

  return {
    source: 'fallback',
    briefing: `Fleet utilization is about ${utilizationPct}% with ${onTrip} of ${fleetData.length} vehicles on trip. ${riskTrips} active or delayed jobs need attention. Keep idle vans near Banjara Hills and HITEC City for the afternoon peak.`,
    utilizationPct,
    riskTripCount: riskTrips,
    suggestions: [
      'Stage one available van near HITEC City before 5pm.',
      'Call drivers on delayed jobs for an ETA update.',
    ],
  };
}

function chatWithAssistantFallback(userMessage) {
  return {
    source: 'fallback',
    reply:
      'I can still help with RouteWise basics while AI is offline. Share origin, destination, and time, and I will use historical delay patterns to suggest a buffer. For live optimization, try again in a minute.',
    userMessage,
  };
}

module.exports = {
  generateRouteOptimizationFallback,
  predictDisruptionRiskFallback,
  generatePersonalizedRecommendationFallback,
  generateFleetSummaryFallback,
  chatWithAssistantFallback,
};
