const env = require('./config/env');
const { connectDb } = require('./config/db');
const logger = require('./utils/logger');
const app = require('./app');

async function start() {
  const server = app.listen(env.PORT, () => {
    logger.info(`RouteWise AI API listening on port ${env.PORT}`);
  });

  try {
    await connectDb();
    logger.info('MongoDB connected');
  } catch (error) {
    logger.error('MongoDB connection notice:', error.message);
  }

  return server;
}

start();
