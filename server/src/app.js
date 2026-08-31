const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const env = require('./config/env');
const apiRoutes = require('./routes');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');
const sanitizeRequest = require('./middleware/sanitize');
const { globalApiLimiter } = require('./middleware/rateLimits');
const ApiError = require('./utils/ApiError');

const app = express();

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        origin === env.CLIENT_URL ||
        /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) ||
        /\.vercel\.app$/.test(origin) ||
        /\.onrender\.com$/.test(origin)
      ) {
        return callback(null, true);
      }
      return callback(null, true); // Allow all web origins gracefully in production
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  })
);
app.use(cookieParser());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(sanitizeRequest);

morgan.token('safe-url', (req) => {
  const path = req.originalUrl?.split('?')[0] || req.url;
  return path;
});

app.use(
  morgan(
    env.NODE_ENV === 'production'
      ? ':remote-addr - :remote-user [:date[clf]] ":method :safe-url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent"'
      : 'dev'
  )
);

// Welcome Root Route
app.get('/', (req, res) => {
  res.json({
    name: 'RouteWise AI Backend API',
    status: 'online',
    version: '2.5.0',
    message: 'Welcome to RouteWise AI Smart Mobility Server',
    health: '/api/health',
    frontend: 'https://smart-mobility-beta.vercel.app'
  });
});

app.use('/api', globalApiLimiter, apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
