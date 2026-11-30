import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  sendCollaborationEmail,
  validateAndSanitizeFeedback,
  type MailDeliveryResult,
  type SanitizedFeedback,
} from './server/feedbackMailer.ts';
import { createFeedbackRateLimiter } from './server/rateLimiter.ts';

const GENERIC_SUCCESS_MESSAGE =
  'Your note has been submitted successfully. Thank you for reaching out.';
const GENERIC_FAILURE_MESSAGE =
  'Your note could not be submitted. Please try again later.';

export interface AppServerOptions {
  deliverEmail?: (data: SanitizedFeedback) => Promise<MailDeliveryResult>;
  rateLimiter?: ReturnType<typeof createFeedbackRateLimiter>;
  serveFrontend?: boolean;
}

function isRestrictedPath(reqPath: string): boolean {
  const normalized = reqPath.toLowerCase();
  return (
    normalized === '/server' ||
    normalized.startsWith('/server/') ||
    normalized === '/server.ts' ||
    normalized === '/package.json' ||
    normalized === '/package-lock.json' ||
    normalized === '/bun.lock' ||
    normalized === '/tsconfig.json' ||
    normalized.startsWith('/.env') ||
    normalized.startsWith('/.git')
  );
}

export async function createServerApp(options: AppServerOptions = {}) {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  const limiter = options.rateLimiter ?? createFeedbackRateLimiter();
  const deliver = options.deliverEmail ?? ((data) => sendCollaborationEmail(data));

  app.use((req: Request, res: Response, next: NextFunction) => {
    if (isRestrictedPath(req.path)) {
      res.status(404).end();
      return;
    }
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.post(
    '/api/contact',
    express.json({ limit: '16kb' }),
    async (req: Request, res: Response) => {
      const validation = validateAndSanitizeFeedback(req.body);
      if (!validation.valid || !validation.data) {
        res.status(400).json({
          ok: false,
          message: GENERIC_FAILURE_MESSAGE,
          ...(validation.errors ? { errors: validation.errors } : {}),
        });
        return;
      }

      const clientKey = req.ip || req.socket.remoteAddress || 'unknown';
      const rateDecision = limiter.checkAndRecord(clientKey, validation.data);
      if (!rateDecision.allowed) {
        res.status(429).json({
          ok: false,
          message: GENERIC_FAILURE_MESSAGE,
        });
        return;
      }

      const result = await deliver(validation.data);
      if (!result.ok) {
        res.status(result.status).json({
          ok: false,
          message: GENERIC_FAILURE_MESSAGE,
        });
        return;
      }

      res.status(200).json({
        ok: true,
        message: GENERIC_SUCCESS_MESSAGE,
      });
    }
  );

  app.all('/api/contact', (_req: Request, res: Response) => {
    res.setHeader('Allow', 'POST');
    res.status(405).json({
      ok: false,
      message: GENERIC_FAILURE_MESSAGE,
    });
  });

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({
      ok: false,
      message: GENERIC_FAILURE_MESSAGE,
    });
  });

  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError || (typeof err === 'object' && err !== null && 'type' in err)) {
      res.status(400).json({
        ok: false,
        message: GENERIC_FAILURE_MESSAGE,
      });
      return;
    }
    next(err);
  });

  if (options.serveFrontend !== false) {
    const currentDir = path.dirname(fileURLToPath(import.meta.url));
    const distDir = path.resolve(currentDir, 'dist');
    const isProd = process.env.NODE_ENV === 'production';

    if (isProd && fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    } else {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    }
  }

  return app;
}

const isDirectExecution =
  typeof process.argv[1] === 'string' &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

if (isDirectExecution) {
  const port = Number(process.env.PORT || 3000);
  createServerApp()
    .then((app) => {
      app.listen(port, '0.0.0.0', () => {
        console.log(`Server listening on http://0.0.0.0:${port}`);
      });
    })
    .catch(() => {
      console.error('Failed to start application server.');
      process.exit(1);
    });
}
