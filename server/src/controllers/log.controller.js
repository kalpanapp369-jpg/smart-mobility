const TripLog = require('../models/TripLog');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { findTripOrThrow, assertTripAccess } = require('../utils/tripAccess');

const createLog = asyncHandler(async (req, res) => {
  const { tripId, delayMinutes, congestionLevel, weatherCondition, notes, loggedAt } =
    req.validated.body;

  const trip = await findTripOrThrow(tripId);
  assertTripAccess(req.user, trip);

  if (!['completed', 'delayed'].includes(trip.status)) {
    throw new ApiError(400, 'Logs can only be added for completed or delayed trips');
  }

  const log = await TripLog.create({
    trip: trip._id,
    delayMinutes,
    congestionLevel,
    weatherCondition,
    notes: notes || null,
    loggedAt: loggedAt || new Date(),
  });

  res.status(201).json({
    success: true,
    data: { log },
    message: 'Trip log created',
  });
});

const listLogsForTrip = asyncHandler(async (req, res) => {
  const trip = await findTripOrThrow(req.validated.params.tripId);
  assertTripAccess(req.user, trip);

  const logs = await TripLog.find({ trip: trip._id }).sort({ loggedAt: -1 });

  res.status(200).json({
    success: true,
    data: { logs },
    message: logs.length ? 'Trip logs retrieved' : 'No logs found for this trip',
  });
});

const getLogStats = asyncHandler(async (req, res) => {
  const days = req.validated.query?.days || 7;
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - (days - 1));

  const grouped = await TripLog.aggregate([
    { $match: { loggedAt: { $gte: start } } },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$loggedAt' },
        },
        avgDelayMin: { $avg: '$delayMinutes' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  const byDay = Object.fromEntries(
    grouped.map((row) => [row._id, { avgDelayMin: Math.round(row.avgDelayMin * 10) / 10, count: row.count }])
  );

  const series = [];
  for (let index = 0; index < days; index += 1) {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index);
    const key = date.toISOString().slice(0, 10);
    series.push({
      date: key,
      avgDelayMin: byDay[key]?.avgDelayMin || 0,
      count: byDay[key]?.count || 0,
    });
  }

  res.status(200).json({
    success: true,
    data: { days: series },
    message: 'Log stats retrieved',
  });
});

module.exports = { createLog, listLogsForTrip, getLogStats };
