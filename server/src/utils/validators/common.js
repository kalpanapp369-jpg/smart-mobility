const { z } = require('zod');

const objectId = z
  .string({ error: 'Invalid id' })
  .regex(/^[a-fA-F0-9]{24}$/, 'Invalid id');

const geoPoint = z.object({
  lat: z.number({ error: 'Latitude is required' }).min(-90).max(90),
  lng: z.number({ error: 'Longitude is required' }).min(-180).max(180),
});

const place = z.object({
  label: z.string().trim().min(1).max(255),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

const stop = place.extend({
  order: z.number().int().min(0),
});

function requestSchema({ body, params, query } = {}) {
  return z.object({
    body: body ?? z.record(z.string(), z.unknown()).optional(),
    params: params ?? z.record(z.string(), z.unknown()).optional(),
    query: query ?? z.record(z.string(), z.unknown()).optional(),
  });
}

module.exports = { objectId, geoPoint, place, stop, requestSchema };
