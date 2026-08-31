const express = require('express');
const healthRoutes = require('./health.routes');
const authRoutes = require('./auth.routes');
const tripRoutes = require('./trip.routes');
const fleetRoutes = require('./fleet.routes');
const userRoutes = require('./user.routes');
const logRoutes = require('./log.routes');
const aiRoutes = require('./ai.routes');

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/trips', tripRoutes);
router.use('/fleet', fleetRoutes);
router.use('/users', userRoutes);
router.use('/logs', logRoutes);
router.use('/ai', aiRoutes);

module.exports = router;
