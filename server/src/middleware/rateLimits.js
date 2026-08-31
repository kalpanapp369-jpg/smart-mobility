const rateLimit = require('express-rate-limit');

function jsonLimitMessage(message) {
  return {
    success: false,
    data: null,
    message,
  };
}

const globalApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 400,
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.originalUrl.startsWith('/api/health'),
  message: jsonLimitMessage('Too many requests, please try again later'),
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: jsonLimitMessage('Too many authentication attempts, please try again later'),
});

const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 40,
  standardHeaders: true,
  legacyHeaders: false,
  message: jsonLimitMessage('Too many AI requests, please try again later'),
});

module.exports = { globalApiLimiter, authLimiter, aiLimiter };
