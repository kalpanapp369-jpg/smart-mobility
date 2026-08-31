const Trip = require('../models/Trip');
const ApiError = require('./ApiError');
const { documentId } = require('./ids');

async function findTripOrThrow(id) {
  const trip = await Trip.findById(id);
  if (!trip) {
    throw new ApiError(404, 'Trip not found');
  }
  return trip;
}

function canAccessTrip(user, trip) {
  if (user.role === 'admin') return true;
  const userId = String(user.id);
  if (documentId(trip.user) === userId) return true;
  if (documentId(trip.assignedDriver) === userId) return true;
  if (user.role === 'driver') return true;
  return false;
}

function assertTripAccess(user, trip) {
  if (!canAccessTrip(user, trip)) {
    throw new ApiError(404, 'Trip not found');
  }
}

module.exports = { findTripOrThrow, canAccessTrip, assertTripAccess };
