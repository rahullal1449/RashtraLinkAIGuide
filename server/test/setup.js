import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { beforeAll, afterAll } from 'vitest';
import { ENV } from '../src/config/env.js';
import { connectDB, disconnectDB } from '../src/config/db.js';
import { seedDatabase } from '../src/scripts/seed.js';

let mongoServer;

beforeAll(async () => {
  try {
    mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();
    process.env.MONGODB_URI = uri;
    ENV.MONGODB_URI = uri;
    await connectDB(uri);
    // Seed memory database with full initial dataset
    await seedDatabase();
  } catch (err) {
    console.warn('MongoMemoryServer initialization skipped in sandbox:', err.message);
  }
}, 60000);

afterAll(async () => {
  try {
    await disconnectDB();
    if (mongoServer) {
      await mongoServer.stop();
    }
  } catch (err) {
    // Ignore cleanup errors
  }
}, 30000);
