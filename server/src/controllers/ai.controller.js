const Trip = require('../models/Trip');
const FleetVehicle = require('../models/FleetVehicle');
const ChatMessage = require('../models/ChatMessage');
const asyncHandler = require('../utils/asyncHandler');
const { findTripOrThrow, assertTripAccess } = require('../utils/tripAccess');
const { loadHistoricalContext, loadUserTripHistory } = require('../services/historicalContext');
const { assertChatRateLimit } = require('../services/chatRateLimiter');
const {
  generateRouteOptimization,
  predictDisruptionRisk,
  generatePersonalizedRecommendation,
  generateFleetSummary,
  chatWithAssistant,
} = require('../services/aiProvider');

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

const optimizeRoute = asyncHandler(async (req, res) => {
  const { tripId, origin, destination, stops, scheduledTime } = req.validated.body;
  const tripData = { origin, destination, stops, scheduledTime };

  let trip = null;
  if (tripId) {
    trip = await findTripOrThrow(tripId);
    assertTripAccess(req.user, trip);
  }

  const historicalContext = await loadHistoricalContext(trip || tripData);
  const result = await generateRouteOptimization(tripData, historicalContext);

  if (trip) {
    trip.aiRouteSummary = result.reasoning;
    trip.estimatedDurationMin = result.estimatedDurationMin;
    if (result.distanceKm != null) trip.distanceKm = result.distanceKm;
    if (Array.isArray(result.optimizedStops) && result.optimizedStops.length) {
      trip.stops = result.optimizedStops;
    }
    await trip.save();
  }

  res.status(200).json({
    success: true,
    data: {
      optimizedStops: result.optimizedStops || [],
      reasoning: result.reasoning,
      estimatedDurationMin: result.estimatedDurationMin,
      timeSavedMin: result.timeSavedMin,
      distanceKm: result.distanceKm,
      source: result.source,
    },
    message: 'Route optimization ready',
  });
});

const predictDisruption = asyncHandler(async (req, res) => {
  const payload = req.validated.body;
  let trip = null;
  let tripData = {
    origin: payload.origin,
    destination: payload.destination,
    stops: payload.stops || [],
    scheduledTime: payload.scheduledTime,
  };

  if (payload.tripId) {
    trip = await findTripOrThrow(payload.tripId);
    assertTripAccess(req.user, trip);
    tripData = {
      origin: trip.origin,
      destination: trip.destination,
      stops: trip.stops,
      scheduledTime: trip.scheduledTime,
    };
  }

  const historicalContext = await loadHistoricalContext(tripData);
  const result = await predictDisruptionRisk(tripData, historicalContext);
  const level = ['low', 'medium', 'high'].includes(result.level) ? result.level : 'medium';
  const confidence = Math.min(1, Math.max(0, Number(result.confidence) || 0.4));

  if (trip) {
    trip.aiDisruptionRisk = {
      level,
      reason: result.reason,
      confidence,
    };
    await trip.save();
  }

  res.status(200).json({
    success: true,
    data: {
      level,
      reason: result.reason,
      confidence,
      source: result.source,
    },
    message: 'Disruption prediction ready',
  });
});

const getRecommendations = asyncHandler(async (req, res) => {
  const history = await loadUserTripHistory(req.user.id);
  const result = await generatePersonalizedRecommendation(history);

  res.status(200).json({
    success: true,
    data: {
      suggestions: (result.suggestions || []).slice(0, 3),
      source: result.source,
    },
    message: history.length ? 'Recommendations ready' : 'Recommendations based on limited history',
  });
});

const getFleetSummary = asyncHandler(async (req, res) => {
  const [fleetData, tripsToday] = await Promise.all([
    FleetVehicle.find({}).populate({ path: 'driver', select: 'name isAvailable' }),
    Trip.find({
      scheduledTime: { $gte: startOfToday(), $lte: endOfToday() },
    }).select('status kind scheduledTime assignedDriver'),
  ]);

  const result = await generateFleetSummary(
    fleetData.map((vehicle) => ({
      vehicleNumber: vehicle.vehicleNumber,
      type: vehicle.type,
      status: vehicle.status,
      driver: vehicle.driver?.name,
      isAvailable: vehicle.driver?.isAvailable,
    })),
    tripsToday.map((trip) => ({
      status: trip.status,
      kind: trip.kind,
      scheduledTime: trip.scheduledTime,
    }))
  );

  res.status(200).json({
    success: true,
    data: {
      briefing: result.briefing,
      utilizationPct: result.utilizationPct,
      riskTripCount: result.riskTripCount,
      suggestions: result.suggestions || [],
      source: result.source,
    },
    message: 'Fleet summary ready',
  });
});

const chat = asyncHandler(async (req, res) => {
  assertChatRateLimit(req.user.id);
  const message = req.validated.body.message;

  const recent = await ChatMessage.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(10);
  const conversationHistory = recent.reverse().map((item) => ({
    role: item.role,
    content: item.content,
  }));
  const userTripContext = await loadUserTripHistory(req.user.id, 5);

  const result = await chatWithAssistant(message, conversationHistory, userTripContext);
  const reply = result.reply || 'I could not generate a reply right now.';

  await ChatMessage.create([
    { user: req.user.id, role: 'user', content: message },
    { user: req.user.id, role: 'assistant', content: reply },
  ]);

  res.status(200).json({
    success: true,
    data: {
      reply,
      source: result.source,
    },
    message: 'Assistant reply ready',
  });
});

const chatHistory = asyncHandler(async (req, res) => {
  const limit = req.validated.query?.limit || 30;
  const messages = await ChatMessage.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(limit);

  res.status(200).json({
    success: true,
    data: {
      messages: messages.reverse(),
    },
    message: messages.length ? 'Chat history retrieved' : 'No chat history yet',
  });
});

module.exports = {
  optimizeRoute,
  predictDisruption,
  getRecommendations,
  getFleetSummary,
  chat,
  chatHistory,
};
