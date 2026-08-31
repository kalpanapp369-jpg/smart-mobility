const Trip = require('../models/Trip');
const TripLog = require('../models/TripLog');

function similarHour(date, targetHour) {
  const hour = new Date(date).getHours();
  return Math.abs(hour - targetHour) <= 2;
}

async function loadHistoricalContext(tripLike, limit = 20) {
  const scheduled = tripLike.scheduledTime ? new Date(tripLike.scheduledTime) : new Date();
  const hour = scheduled.getHours();
  const originLabel = tripLike.origin?.label || '';

  const logs = await TripLog.find({})
    .sort({ loggedAt: -1 })
    .limit(80)
    .populate({
      path: 'trip',
      select: 'origin destination scheduledTime status',
    });

  const relevant = logs.filter((log) => {
    if (!log.trip) return false;
    const hourMatch = similarHour(log.trip.scheduledTime, hour);
    const labelMatch =
      originLabel &&
      (`${log.trip.origin?.label || ''} ${log.trip.destination?.label || ''}`
        .toLowerCase()
        .includes(originLabel.split(',')[0].toLowerCase()));
    return hourMatch || labelMatch;
  });

  return (relevant.length ? relevant : logs).slice(0, limit).map((log) => ({
    delayMinutes: log.delayMinutes,
    congestionLevel: log.congestionLevel,
    weatherCondition: log.weatherCondition,
    notes: log.notes,
    origin: log.trip?.origin?.label,
    destination: log.trip?.destination?.label,
    scheduledTime: log.trip?.scheduledTime,
  }));
}

async function loadUserTripHistory(userId, limit = 12) {
  const trips = await Trip.find({ user: userId }).sort({ scheduledTime: -1 }).limit(limit);
  const tripIds = trips.map((trip) => trip._id);
  const logs = await TripLog.find({ trip: { $in: tripIds } });
  const logByTrip = new Map(logs.map((log) => [log.trip.toString(), log]));

  return trips.map((trip) => {
    const log = logByTrip.get(trip._id.toString());
    return {
      origin: trip.origin?.label,
      destination: trip.destination?.label,
      status: trip.status,
      scheduledTime: trip.scheduledTime,
      estimatedDurationMin: trip.estimatedDurationMin,
      actualDurationMin: trip.actualDurationMin,
      delayMinutes: log?.delayMinutes ?? 0,
      congestionLevel: log?.congestionLevel ?? null,
    };
  });
}

module.exports = { loadHistoricalContext, loadUserTripHistory };
