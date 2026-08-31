const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  listFleetSchema,
  updateLocationSchema,
  updateAvailabilitySchema,
} = require('../utils/validators/fleetValidator');
const {
  listFleet,
  updateDriverLocation,
  updateDriverAvailability,
} = require('../controllers/fleet.controller');

const router = express.Router();

router.use(protect);

router.get('/', authorize('admin'), validate(listFleetSchema), listFleet);
router.patch(
  '/:driverId/location',
  authorize('driver', 'admin'),
  validate(updateLocationSchema),
  updateDriverLocation
);
router.patch(
  '/:driverId/availability',
  authorize('driver', 'admin'),
  validate(updateAvailabilitySchema),
  updateDriverAvailability
);

module.exports = router;
