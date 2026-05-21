import app from './app';
import { ENV } from './config/env';
import { connectDB, disconnectDB } from './config/database';
import { logger } from './utils/logger';

async function main(): Promise<void> {
  await connectDB();

  const server = app.listen(ENV.PORT, () => {
    logger.info(`🚀 HabitQuest API corriendo en http://localhost:${ENV.PORT}`);
    logger.info(`📋 Entorno: ${ENV.NODE_ENV}`);
    logger.info(`📖 Health check: http://localhost:${ENV.PORT}/health`);
  });

  // Cierre limpio
  const shutdown = async (signal: string) => {
    logger.info(`🛑 Señal ${signal} recibida, cerrando servidor...`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

main().catch((err) => {
  console.error('Error fatal al iniciar el servidor:', err);
  process.exit(1);
});
