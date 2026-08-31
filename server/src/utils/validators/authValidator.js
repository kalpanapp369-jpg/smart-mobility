const { z } = require('zod');

const ROLES = ['commuter', 'driver', 'admin'];

const emailSchema = z
  .string()
  .trim()
  .min(1, 'Email is required')
  .email('Enter a valid email address');

const passwordSchema = z
  .string()
  .min(6, 'Password must be at least 6 characters');

const registerBodySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(120, 'Name is too long'),
  email: emailSchema,
  password: passwordSchema,
  role: z.enum(ROLES, { error: 'Role must be commuter, driver, or admin' }).default('commuter'),
  phone: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .default('+91 98480 00000'),
});

const loginBodySchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

const registerSchema = z.object({ body: registerBodySchema });
const loginSchema = z.object({ body: loginBodySchema });

module.exports = {
  ROLES,
  registerSchema,
  loginSchema,
};
