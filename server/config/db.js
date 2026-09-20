const mongoose = require('mongoose');

let mongodInstance = null;

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tribal_scholarship_db';

  try {
    console.log(`[DB] Attempting connection to MongoDB at: ${uri}`);
    // Set 2.5 second timeout to quickly detect if local MongoDB isn't running
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2500,
    });
    console.log(`[DB] Successfully connected to MongoDB: ${mongoose.connection.host}`);
  } catch (error) {
    console.warn(`[DB] Standard MongoDB connection failed (${error.message}).`);
    console.log('[DB] Launching zero-configuration embedded MongoDB server (MongoMemoryServer)...');

    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      mongodInstance = await MongoMemoryServer.create();
      const inMemoryUri = mongodInstance.getUri();
      console.log(`[DB] In-Memory MongoDB running at: ${inMemoryUri}`);

      await mongoose.connect(inMemoryUri);
      console.log('[DB] Connected to embedded MongoDB successfully.');
    } catch (memError) {
      console.error('[DB] Critical error connecting to database:', memError.message);
      process.exit(1);
    }
  }
};

const disconnectDB = async () => {
  await mongoose.disconnect();
  if (mongodInstance) {
    await mongodInstance.stop();
  }
};

module.exports = { connectDB, disconnectDB };
