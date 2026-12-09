import express, { type Express } from 'express';
import cors from 'cors';
import { env } from './config.js';
import { contentRouter } from './routes/content.routes.js';
import { contactRouter } from './routes/contact.routes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { countMessages } from './lib/contactStore.js';

export function createApp(): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(
    cors({
      origin: env.corsOrigins.includes('*') ? true : env.corsOrigins,
    }),
  );
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', async (_req, res) => {
    res.json({
      status: 'ok',
      uptime: process.uptime(),
      messages: await countMessages().catch(() => 0),
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api', contentRouter);
  app.use('/api', contactRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
