const { ZodError } = require('zod');
const env = require('../config/env');
const ApiError = require('../utils/ApiError');
const logger = require('../utils/logger');

function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';
  let details = err.details || null;

  if (err instanceof ZodError) {
    statusCode = 400;
    message = 'Validation failed';
    details = err.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    }));
  }

  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Invalid or expired token';
    details = null;
  }

  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid identifier';
    details = null;
  }

  if (err.code === 11000) {
    statusCode = 409;
    message = 'Duplicate value';
    details = null;
  }

  const isProduction = env.NODE_ENV === 'production';
  const isServerError = statusCode >= 500;

  if (isServerError) {
    logger.error(`${req.method} ${req.originalUrl?.split('?')[0]} ${statusCode}`);
  }

  const payload = {
    success: false,
    data: null,
    message: isProduction && isServerError ? 'Internal server error' : message,
  };

  if (details && statusCode < 500) {
    payload.details = details;
  }

  res.status(statusCode).json(payload);
}

module.exports = { errorHandler, notFoundHandler };
