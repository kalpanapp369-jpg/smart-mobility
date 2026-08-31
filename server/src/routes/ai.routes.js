const express = require('express');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');
const {
  optimizeRouteSchema,
  predictDisruptionSchema,
  chatSchema,
  chatHistorySchema,
} = require('../utils/validators/aiValidator');
const {
  optimizeRoute,
  predictDisruption,
  getRecommendations,
  getFleetSummary,
  chat,
  chatHistory,
} = require('../controllers/ai.controller');
const { aiLimiter } = require('../middleware/rateLimits');

const router = express.Router();

router.use(protect);
router.use(aiLimiter);

router.post('/optimize-route', validate(optimizeRouteSchema), optimizeRoute);
router.post('/predict-disruption', validate(predictDisruptionSchema), predictDisruption);
router.get('/recommendations', authorize('commuter'), getRecommendations);
router.get('/fleet-summary', authorize('admin'), getFleetSummary);
router.post('/chat', validate(chatSchema), chat);
router.get('/chat/history', validate(chatHistorySchema), chatHistory);

module.exports = router;
