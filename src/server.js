import { app } from './app.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { connectDatabase } from './db/connect.js';

let server;
let shuttingDown = false;

async function start() {
  try {
    await connectDatabase();
  } catch (error) {
    logger.error({ err: error }, 'MongoDB connection failed; starting in degraded mode');
  }

  server = app.listen(env.PORT, () => logger.info({ port: env.PORT }, 'GIVEAWAY API listening'));
}

async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info({ signal }, 'Shutting down');

  const forceExit = setTimeout(() => process.exit(1), 10_000);
  forceExit.unref();

  if (server) await new Promise((resolve) => server.close(resolve));
  try {
    const mongoose = await import('mongoose');
    await mongoose.default.disconnect();
  } catch (error) {
    logger.error({ err: error }, 'Error while disconnecting from MongoDB');
    process.exitCode = 1;
  }
  clearTimeout(forceExit);
}

process.once('SIGINT', () => void shutdown('SIGINT'));
process.once('SIGTERM', () => void shutdown('SIGTERM'));

start().catch((error) => {
  logger.fatal({ err: error }, 'Server startup failed');
  process.exitCode = 1;
});
