const { z } = require('zod');
const { objectId, requestSchema } = require('./common');

const createTripLogSchema = requestSchema({
  body: z.object({
    tripId: objectId,
    delayMinutes: z.number().min(0),
    congestionLevel: z.enum(['low', 'medium', 'high']),
    weatherCondition: z.string().trim().min(1).max(80),
    notes: z.string().trim().max(2000).optional(),
    loggedAt: z.coerce.date().optional(),
  }),
});

const tripLogParamsSchema = requestSchema({
  params: z.object({ tripId: objectId }),
});

const logStatsSchema = requestSchema({
  query: z.object({
    days: z.coerce.number().int().min(1).max(30).optional(),
  }),
});

module.exports = { createTripLogSchema, tripLogParamsSchema, logStatsSchema };
