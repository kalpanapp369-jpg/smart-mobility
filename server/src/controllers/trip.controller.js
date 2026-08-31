const Trip = require('../models/Trip');
const User = require('../models/User');
const FleetVehicle = require('../models/FleetVehicle');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { getPagination, paginationMeta } = require('../utils/pagination');
const { findTripOrThrow, assertTripAccess } = require('../utils/tripAccess');
const { documentId } = require('../utils/ids');

const tripPopulate = [
  { path: 'user', select: 'name email role phone' },
  { path: 'assignedDriver', select: 'name email role phone isAvailable currentLocation' },
];

async function syncFleetForTrip(trip) {
  if (!trip.assignedDriver) return;

  const onDuty = trip.status === 'in_progress' || trip.status === 'delayed';
  await FleetVehicle.findOneAndUpdate(
    { driver: trip.assignedDriver },
    { status: onDuty ? 'on_trip' : 'idle' }
  );
}

const createTrip = asyncHandler(async (req, res) => {
  const payload = req.validated.body;
  const role = req.user.role;

  if (role === 'commuter' && payload.kind === 'delivery_job') {
    throw new ApiError(403, 'Commuters cannot create delivery jobs');
  }

  if (role === 'commuter' && payload.userId && String(payload.userId) !== String(req.user.id)) {
    throw new ApiError(403, 'You can only create trips for yourself');
  }

  const kind = role === 'admin' ? payload.kind || 'delivery_job' : 'commuter_trip';
  const ownerId = role === 'admin' && payload.userId ? payload.userId : req.user.id;

  if (role === 'admin' && payload.userId) {
    const owner = await User.findById(ownerId);
    if (!owner) {
      throw new ApiError(404, 'Trip owner not found');
    }
  }

  const assignedDriver = role === 'driver' ? req.user.id : payload.assignedDriver || null;

  const trip = await Trip.create({
    user: ownerId,
    assignedDriver,
    kind,
    origin: payload.origin,
    destination: payload.destination,
    stops: payload.stops || [],
    scheduledTime: payload.scheduledTime,
    status: 'planned',
    distanceKm: payload.distanceKm ?? null,
    estimatedDurationMin: payload.estimatedDurationMin ?? null,
  });

  const populated = await trip.populate(tripPopulate);

  res.status(201).json({
    success: true,
    data: { trip: populated },
    message: 'Trip created',
  });
});

const listTrips = asyncHandler(async (req, res) => {
  const { status, driver, from, to } = req.validated.query || {};
  const pagination = getPagination(req.validated.query || {});
  const filter = {};

  if (req.user.role === 'commuter') {
    if (status === 'completed') {
      filter.$or = [{ user: req.user.id }, { status: 'completed' }];
    } else {
      filter.user = req.user.id;
    }
  } else if (req.user.role === 'driver') {
    if (status === 'completed') {
      filter.$or = [{ assignedDriver: req.user.id }, { status: 'completed' }];
    } else {
      filter.$or = [{ assignedDriver: req.user.id }, { assignedDriver: null, status: 'planned' }];
    }
  }

  if (status) filter.status = status;

  if (req.user.role === 'admin' && driver) {
    filter.assignedDriver = driver;
  }

  if (from || to) {
    filter.scheduledTime = {};
    if (from) filter.scheduledTime.$gte = from;
    if (to) filter.scheduledTime.$lte = to;
  }

  const [trips, total] = await Promise.all([
    Trip.find(filter)
      .sort({ updatedAt: -1, scheduledTime: -1 })
      .skip(pagination.skip)
      .limit(pagination.limit)
      .populate(tripPopulate),
    Trip.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: {
      trips,
      pagination: paginationMeta({ ...pagination, total }),
    },
    message: 'Trips retrieved',
  });
});

const getTrip = asyncHandler(async (req, res) => {
  const trip = await Trip.findById(req.validated.params.id).populate(tripPopulate);
  if (!trip) {
    throw new ApiError(404, 'Trip not found');
  }

  assertTripAccess(req.user, trip);

  res.status(200).json({
    success: true,
    data: { trip },
    message: 'Trip retrieved',
  });
});

const updateTripStatus = asyncHandler(async (req, res) => {
  const trip = await findTripOrThrow(req.validated.params.id);
  const { status, actualDurationMin } = req.validated.body;

  if (req.user.role === 'driver' || req.user.role === 'admin' || req.user.role === 'commuter') {
    if (!trip.assignedDriver && req.user.role === 'driver') {
      trip.assignedDriver = req.user.id;
    } else if (req.user.role === 'driver' && (!trip.assignedDriver || documentId(trip.assignedDriver) !== String(req.user.id))) {
      trip.assignedDriver = req.user.id;
    }
  }

  trip.status = status;
  if (actualDurationMin !== undefined) {
    trip.actualDurationMin = actualDurationMin;
  }

  await trip.save();
  await syncFleetForTrip(trip);
  const populated = await trip.populate(tripPopulate);

  res.status(200).json({
    success: true,
    data: { trip: populated },
    message: 'Trip status updated',
  });
});

const assignDriver = asyncHandler(async (req, res) => {
  const trip = await findTripOrThrow(req.validated.params.id);
  const driver = await User.findById(req.validated.body.driverId);

  if (!driver) {
    throw new ApiError(404, 'Driver not found');
  }

  if (driver.role !== 'driver') {
    throw new ApiError(400, 'Assigned user must have the driver role');
  }

  trip.assignedDriver = driver._id;
  await trip.save();
  await syncFleetForTrip(trip);
  const populated = await trip.populate(tripPopulate);

  res.status(200).json({
    success: true,
    data: { trip: populated },
    message: 'Driver assigned',
  });
});

const deleteTrip = asyncHandler(async (req, res) => {
  const trip = await findTripOrThrow(req.validated.params.id);
  assertTripAccess(req.user, trip);

  if (req.user.role === 'driver') {
    throw new ApiError(403, 'Drivers cannot delete trips');
  }

  if (trip.status !== 'planned') {
    throw new ApiError(400, 'Only planned trips can be deleted');
  }

  await trip.deleteOne();

  res.status(200).json({
    success: true,
    data: null,
    message: 'Trip deleted',
  });
});

const RISK_SCORE = { low: 1, medium: 2, high: 3 };

function startOfToday() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

function endOfToday() {
  const date = new Date();
  date.setHours(23, 59, 59, 999);
  return date;
}

const getTripStats = asyncHandler(async (req, res) => {
  const todayStart = startOfToday();
  const todayEnd = endOfToday();

  const [
    planned,
    inProgress,
    completed,
    cancelled,
    delayed,
    delayedToday,
    riskDocs,
    vehicleTotal,
    vehiclesOnTrip,
  ] = await Promise.all([
    Trip.countDocuments({ status: 'planned' }),
    Trip.countDocuments({ status: 'in_progress' }),
    Trip.countDocuments({ status: 'completed' }),
    Trip.countDocuments({ status: 'cancelled' }),
    Trip.countDocuments({ status: 'delayed' }),
    Trip.countDocuments({
      status: 'delayed',
      scheduledTime: { $gte: todayStart, $lte: todayEnd },
    }),
    Trip.find({ 'aiDisruptionRisk.level': { $in: ['low', 'medium', 'high'] } }).select(
      'aiDisruptionRisk.level'
    ),
    FleetVehicle.countDocuments(),
    FleetVehicle.countDocuments({ status: 'on_trip' }),
  ]);

  const riskScores = riskDocs.map((trip) => RISK_SCORE[trip.aiDisruptionRisk.level] || 0);
  const avgRiskScore =
    riskScores.length > 0
      ? Math.round((riskScores.reduce((sum, value) => sum + value, 0) / riskScores.length) * 10) / 10
      : 0;
  const avgRiskLevel =
    avgRiskScore === 0 ? 'n/a' : avgRiskScore < 1.5 ? 'low' : avgRiskScore < 2.5 ? 'medium' : 'high';

  res.status(200).json({
    success: true,
    data: {
      activeTrips: inProgress + delayed,
      delayedToday,
      utilizationPct: vehicleTotal ? Math.round((vehiclesOnTrip / vehicleTotal) * 100) : 0,
      avgRiskScore,
      avgRiskLevel,
      statusCounts: {
        planned,
        in_progress: inProgress,
        completed,
        delayed,
        cancelled,
      },
    },
    message: 'Trip stats retrieved',
  });
});

module.exports = {
  createTrip,
  listTrips,
  getTrip,
  getTripStats,
  updateTripStatus,
  assignDriver,
  deleteTrip,
};
