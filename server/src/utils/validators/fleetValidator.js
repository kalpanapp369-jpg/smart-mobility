const { z } = require('zod');
const { objectId, geoPoint, requestSchema } = require('./common');

const listFleetSchema = requestSchema({
  query: z.object({
    status: z.enum(['idle', 'on_trip', 'maintenance']).optional(),
  }),
});

const driverIdParams = requestSchema({
  params: z.object({ driverId: objectId }),
});

const updateLocationSchema = requestSchema({
  params: z.object({ driverId: objectId }),
  body: geoPoint,
});

const updateAvailabilitySchema = requestSchema({
  params: z.object({ driverId: objectId }),
  body: z.object({
    isAvailable: z.boolean(),
  }),
});

module.exports = {
  listFleetSchema,
  driverIdParams,
  updateLocationSchema,
  updateAvailabilitySchema,
};
