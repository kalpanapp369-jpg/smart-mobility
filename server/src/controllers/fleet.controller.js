const User = require('../models/User');
const FleetVehicle = require('../models/FleetVehicle');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { toPublicUser } = require('../utils/auth');

function assertDriverSelfOrAdmin(req, driverId) {
  if (req.user.role === 'admin') return;
  if (req.user.role === 'driver' && String(req.user.id) === String(driverId)) return;
  throw new ApiError(403, 'You do not have permission to update this driver');
}

const listFleet = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.validated.query?.status) {
    filter.status = req.validated.query.status;
  }

  const vehicles = await FleetVehicle.find(filter)
    .sort({ updatedAt: -1 })
    .populate({
      path: 'driver',
      select: 'name email phone role isAvailable currentLocation vehicleType vehicleNumber capacity',
    });

  res.status(200).json({
    success: true,
    data: { vehicles },
    message: 'Fleet retrieved',
  });
});

const updateDriverLocation = asyncHandler(async (req, res) => {
  const { driverId } = req.validated.params;
  assertDriverSelfOrAdmin(req, driverId);

  const driver = await User.findById(driverId);
  if (!driver || driver.role !== 'driver') {
    throw new ApiError(404, 'Driver not found');
  }

  const point = { lat: req.validated.body.lat, lng: req.validated.body.lng };
  driver.currentLocation = point;
  await driver.save();

  const vehicle = await FleetVehicle.findOneAndUpdate(
    { driver: driverId },
    { lastLocation: { ...point, updatedAt: new Date() } },
    { returnDocument: 'after' }
  );

  res.status(200).json({
    success: true,
    data: {
      driver: toPublicUser(driver),
      vehicle,
    },
    message: 'Location updated',
  });
});

const updateDriverAvailability = asyncHandler(async (req, res) => {
  const { driverId } = req.validated.params;
  assertDriverSelfOrAdmin(req, driverId);

  const driver = await User.findById(driverId);
  if (!driver || driver.role !== 'driver') {
    throw new ApiError(404, 'Driver not found');
  }

  driver.isAvailable = req.validated.body.isAvailable;
  await driver.save();

  res.status(200).json({
    success: true,
    data: { driver: toPublicUser(driver) },
    message: 'Availability updated',
  });
});

module.exports = {
  listFleet,
  updateDriverLocation,
  updateDriverAvailability,
};
