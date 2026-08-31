const { z } = require('zod');
const { objectId, place, stop, requestSchema } = require('./common');

const TRIP_KINDS = ['commuter_trip', 'delivery_job'];
const TRIP_STATUSES = ['planned', 'in_progress', 'completed', 'cancelled', 'delayed'];

const createTripSchema = requestSchema({
  body: z
    .object({
      kind: z.enum(TRIP_KINDS).optional(),
      origin: place,
      destination: place,
      stops: z.array(stop).optional().default([]),
      scheduledTime: z.coerce.date(),
      distanceKm: z.number().min(0).optional(),
      estimatedDurationMin: z.number().min(0).optional(),
      userId: objectId.optional(),
    })
    .superRefine((data, ctx) => {
      if (data.kind === 'delivery_job' && data.stops.length === 0) {
        ctx.addIssue({
          code: 'custom',
          path: ['stops'],
          message: 'Delivery jobs must include at least one stop',
        });
      }
    }),
});

const listTripsSchema = requestSchema({
  query: z.object({
    status: z.enum(TRIP_STATUSES).optional(),
    driver: objectId.optional(),
    from: z.coerce.date().optional(),
    to: z.coerce.date().optional(),
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
  }),
});

const tripIdParams = requestSchema({
  params: z.object({ id: objectId }),
});

const tripStatsSchema = requestSchema({
  query: z.object({}).optional(),
});

const updateTripStatusSchema = requestSchema({
  params: z.object({ id: objectId }),
  body: z.object({
    status: z.enum(TRIP_STATUSES),
    actualDurationMin: z.number().min(0).optional(),
  }),
});

const assignDriverSchema = requestSchema({
  params: z.object({ id: objectId }),
  body: z.object({
    driverId: objectId,
  }),
});

module.exports = {
  TRIP_KINDS,
  TRIP_STATUSES,
  createTripSchema,
  listTripsSchema,
  tripIdParams,
  tripStatsSchema,
  updateTripStatusSchema,
  assignDriverSchema,
};
