import express, { type Express } from 'express';
import cors from 'cors';
import { env } from './config.js';
import { initDatabase } from './db/init.js';
import { contentRouter } from './routes/content.routes.js';
import { contactRouter } from './routes/contact.routes.js';
import { adminRouter } from './routes/admin.routes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { countMessages } from './lib/contactStore.js';
import { uploadDir } from './lib/uploads.js';

export function createApp(): Express {
  initDatabase();

  const app = express();

  app.disable('x-powered-by');
  app.use(
    cors({
      origin: env.corsOrigins.includes('*') ? true : env.corsOrigins,
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '1mb' }));
  app.get('/uploads/:file', (req, res, next) => {
    const filename = String(req.params.file ?? '');
    if (!/^(?!\.{1,2}$)[A-Za-z0-9._-]+$/.test(filename)) {
      next();
      return;
    }
    res.sendFile(filename, { root: uploadDir, maxAge: '1h' }, (error) => {
      if (error && !res.headersSent) next();
    });
  });
  app.use('/uploads', express.static(uploadDir, { maxAge: '1h', index: false }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      uptime: process.uptime(),
      messages: countMessages(),
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api', contentRouter);
  app.use('/api', contactRouter);
  app.use('/api', adminRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
