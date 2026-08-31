const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  createTripLogSchema,
  tripLogParamsSchema,
  logStatsSchema,
} = require('../utils/validators/logValidator');
const { createLog, listLogsForTrip, getLogStats } = require('../controllers/log.controller');

const router = express.Router();

router.use(protect);

router.post(
  '/',
  authorize('commuter', 'driver', 'admin'),
  validate(createTripLogSchema),
  createLog
);
router.get('/stats', authorize('admin'), validate(logStatsSchema), getLogStats);
router.get('/trip/:tripId', validate(tripLogParamsSchema), listLogsForTrip);

module.exports = router;
