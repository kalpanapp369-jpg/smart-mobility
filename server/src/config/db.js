const mongoose = require('mongoose');
const env = require('./env');

let memoryServer = null;

async function connectDb() {
  mongoose.set('strictQuery', true);

  // Try primary local MongoDB URI first (fast timeout)
  try {
    const conn = await mongoose.connect(env.MONGO_URI, {
      family: 4,
      serverSelectionTimeoutMS: 2000,
      connectTimeoutMS: 2000,
    });
    console.log('MongoDB connected via primary MONGO_URI');
    return conn;
  } catch (err) {
    console.warn('Primary MongoDB URI unreachable, launching embedded MongoDB Memory Server...');
  }

  // Embedded MongoDB Memory Server Fallback
  try {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    if (!memoryServer) {
      memoryServer = await MongoMemoryServer.create();
    }
    const memUri = memoryServer.getUri();
    const conn = await mongoose.connect(memUri);
    console.log('Embedded MongoDB Memory Server connected successfully at:', memUri);
    return conn;
  } catch (fallbackErr) {
    console.error('Failed to start Embedded MongoDB:', fallbackErr.message);
    throw fallbackErr;
  }
}

module.exports = { connectDb };
