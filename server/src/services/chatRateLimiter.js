const ApiError = require('../utils/ApiError');

const windows = new Map();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 8;

function assertChatRateLimit(userId) {
  const now = Date.now();
  const stamps = (windows.get(userId) || []).filter((time) => now - time < WINDOW_MS);
  if (stamps.length >= MAX_REQUESTS) {
    throw new ApiError(429, 'Too many chat requests. Please wait a moment.');
  }
  stamps.push(now);
  windows.set(userId, stamps);
}

module.exports = { assertChatRateLimit };
