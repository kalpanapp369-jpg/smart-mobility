const { z } = require('zod');
const { objectId, place, stop, requestSchema } = require('./common');

const optimizeRouteSchema = requestSchema({
  body: z.object({
    tripId: objectId.optional(),
    origin: place,
    destination: place,
    stops: z.array(stop).optional().default([]),
    scheduledTime: z.coerce.date(),
  }),
});

const predictDisruptionSchema = requestSchema({
  body: z
    .object({
      tripId: objectId.optional(),
      origin: place.optional(),
      destination: place.optional(),
      stops: z.array(stop).optional(),
      scheduledTime: z.coerce.date().optional(),
    })
    .refine((data) => data.tripId || (data.origin && data.destination && data.scheduledTime), {
      message: 'Provide tripId or origin, destination, and scheduledTime',
    }),
});

const chatSchema = requestSchema({
  body: z.object({
    message: z.string().trim().min(1).max(2000),
  }),
});

const chatHistorySchema = requestSchema({
  query: z.object({
    limit: z.coerce.number().int().min(1).max(50).optional(),
  }),
});

module.exports = {
  optimizeRouteSchema,
  predictDisruptionSchema,
  chatSchema,
  chatHistorySchema,
};
