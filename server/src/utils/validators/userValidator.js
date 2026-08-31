const { z } = require('zod');
const { requestSchema } = require('./common');

const VEHICLE_TYPES = ['car', 'van', 'bike', 'truck', 'bus', 'other'];

const listDriversSchema = requestSchema({
  query: z.object({
    isAvailable: z
      .enum(['true', 'false'])
      .optional()
      .transform((value) => (value === undefined ? undefined : value === 'true')),
  }),
});

const listUsersSchema = requestSchema({
  query: z.object({
    role: z.enum(['commuter', 'driver', 'admin']).optional(),
    page: z.coerce.number().int().min(1).optional(),
    limit: z.coerce.number().int().min(1).max(100).optional(),
  }),
});

const updateMeSchema = requestSchema({
  body: z
    .object({
      name: z.string().trim().min(2).max(120).optional(),
      phone: z
        .string()
        .trim()
        .regex(/^\+?[0-9]{10,15}$/, 'Enter a valid phone number')
        .optional(),
      avatarUrl: z.string().trim().url().nullable().optional(),
      vehicleType: z.enum(VEHICLE_TYPES).nullable().optional(),
      vehicleNumber: z.string().trim().max(20).nullable().optional(),
      capacity: z.number().int().min(1).nullable().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: 'Provide at least one field to update',
    }),
});

module.exports = { listDriversSchema, listUsersSchema, updateMeSchema };
