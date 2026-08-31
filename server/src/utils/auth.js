const jwt = require('jsonwebtoken');
const env = require('../config/env');

const AUTH_COOKIE = 'token';

function signAuthToken(user) {
  return jwt.sign(
    { userId: user._id.toString(), role: user.role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );
}

function cookieOptions() {
  const isProduction = env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/',
    maxAge: parseExpiryMs(env.JWT_EXPIRES_IN),
  };
}

function parseExpiryMs(value) {
  const match = /^(\d+)([smhd])?$/.exec(String(value).trim());
  if (!match) return 7 * 24 * 60 * 60 * 1000;

  const amount = Number(match[1]);
  const unit = match[2] || 's';
  const multipliers = { s: 1000, m: 60 * 1000, h: 60 * 60 * 1000, d: 24 * 60 * 60 * 1000 };
  return amount * multipliers[unit];
}

function toPublicUser(user) {
  const source = typeof user.toObject === 'function' ? user.toObject() : user;

  return {
    id: source._id.toString(),
    name: source.name,
    email: source.email,
    role: source.role,
    phone: source.phone,
    avatarUrl: source.avatarUrl || null,
    authProvider: source.authProvider || 'local',
    vehicleType: source.vehicleType || null,
    vehicleNumber: source.vehicleNumber || null,
    capacity: source.capacity || null,
    isAvailable: Boolean(source.isAvailable),
    currentLocation: source.currentLocation || null,
    createdAt: source.createdAt,
  };
}

module.exports = {
  AUTH_COOKIE,
  signAuthToken,
  cookieOptions,
  toPublicUser,
};
