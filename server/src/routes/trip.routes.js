const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  createTripSchema,
  listTripsSchema,
  tripIdParams,
  tripStatsSchema,
  updateTripStatusSchema,
  assignDriverSchema,
} = require('../utils/validators/tripValidator');
const {
  createTrip,
  listTrips,
  getTrip,
  getTripStats,
  updateTripStatus,
  assignDriver,
  deleteTrip,
} = require('../controllers/trip.controller');

const router = express.Router();

router.use(protect);

router.post('/', authorize('commuter', 'driver', 'admin'), validate(createTripSchema), createTrip);
router.get('/stats', authorize('admin'), validate(tripStatsSchema), getTripStats);
router.get('/', validate(listTripsSchema), listTrips);
router.get('/:id', validate(tripIdParams), getTrip);
router.patch(
  '/:id/status',
  authorize('driver', 'admin'),
  validate(updateTripStatusSchema),
  updateTripStatus
);
router.patch(
  '/:id/assign-driver',
  authorize('admin'),
  validate(assignDriverSchema),
  assignDriver
);
router.delete('/:id', authorize('commuter', 'admin'), validate(tripIdParams), deleteTrip);

module.exports = router;
