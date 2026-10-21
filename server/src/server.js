import app from './app.js';
import { ENV } from './config/env.js';
import { connectDB, disconnectDB } from './config/db.js';

const startServer = async () => {
  // Connect to MongoDB
  await connectDB();

  const PORT = ENV.PORT || 5000;
  const server = app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚀 RashtraLink AI Guide Backend running on port ${PORT}`);
    console.log(`📍 Environment: ${ENV.NODE_ENV}`);
    console.log(`🤖 AI Provider: ${ENV.AI_PROVIDER}`);
    console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
    console.log(`====================================================`);
  });

  // Graceful shutdown
  const handleExit = async (signal) => {
    console.log(`\nReceived ${signal}. Gracefully shutting down...`);
    server.close(async () => {
      await disconnectDB();
      console.log('Server and database closed. Bye!');
      process.exit(0);
    });
  };

  process.on('SIGINT', () => handleExit('SIGINT'));
  process.on('SIGTERM', () => handleExit('SIGTERM'));
};

startServer();
