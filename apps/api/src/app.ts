import Fastify, { type FastifyInstance } from 'fastify';
import cookie from '@fastify/cookie';
import helmet from '@fastify/helmet';
import rateLimit from '@fastify/rate-limit';
import type { AppConfig } from './config';
import type { DB } from './db/client';
import { AppError } from './lib/errors';
import { createMailer, type Mailer } from './lib/mailer';
import { DbBackend, FileBackend, Storage } from './lib/storage';
import { createViberProvider } from './services/viber/provider';
import { deviceNotifications, runBudgetNotifications } from './services/budgetNotify';
import { sweepEndedTrials } from './services/trialCleanup';
import type { AppDeps } from './types';
import { businessRoutes } from './routes/business';
import { superAdminRoutes } from './routes/superadmin';
import { publicRoutes } from './routes/public';
import './types';

export interface BuildOptions {
  config: AppConfig;
  db: DB;
  mailer?: Mailer;
  logger?: boolean;
  /** Max login/reset attempts per IP per minute (lower in production, raised in tests). */
  authRateLimit?: number;
}

const UNIQUE_CONSTRAINT_CODES: Record<string, AppError['code']> = {
  users_email_uq: 'email_taken',
  super_admins_email_uq: 'email_taken',
  businesses_slug_uq: 'slug_taken',
  roles_business_name_uq: 'role_name_taken',
  outlets_business_name_uq: 'outlet_name_taken',
  plans_code_uq: 'code_taken',
  addons_code_uq: 'code_taken',
  products_business_sku_uq: 'sku_taken',
  categories_business_name_uq: 'category_name_taken',
  tables_outlet_name_uq: 'table_name_taken',
  invoices_source_quotation_uq: 'already_converted',
};

export async function buildApp(opts: BuildOptions): Promise<FastifyInstance> {
  const { config } = opts;
  const app = Fastify({
    logger: opts.logger === false ? false : config.NODE_ENV === 'development' ? { transport: { target: 'pino-pretty' } } : true,
    // Trust exactly N reverse-proxy hops so req.ip (rate limiting, audit) cannot be spoofed via X-Forwarded-For.
    trustProxy: config.TRUST_PROXY > 0 ? (_addr: string, hop: number) => hop < config.TRUST_PROXY : false,
    bodyLimit: 1_048_576,
  });

  const deps: AppDeps = {
    db: opts.db,
    config,
    mailer: opts.mailer ?? createMailer(config, app.log),
    viber: createViberProvider(config, app.log),
    storage: new Storage(config.STORAGE_DRIVER === 'db' ? new DbBackend(opts.db) : new FileBackend(config.STORAGE_DIR)),
    log: app.log,
  };
  app.decorate('deps', deps);
  app.decorateRequest('biz', null);
  app.decorateRequest('sa', null);

  await app.register(helmet, {
    contentSecurityPolicy: { directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] } },
    crossOriginResourcePolicy: { policy: 'same-origin' },
  });
  await app.register(cookie);
  await app.register(rateLimit, {
    global: true,
    max: config.RATE_LIMIT_DISABLED ? 1_000_000 : 600,
    timeWindow: '1 minute',
    errorResponseBuilder: (_req, ctx) => new AppError('rate_limited', `Too many requests, retry in ${ctx.after}`),
  });

  // Never cache authenticated API responses.
  app.addHook('onSend', async (_req, reply) => {
    reply.header('cache-control', 'no-store');
  });

  app.setErrorHandler((err, req, reply) => {
    if (err instanceof AppError) {
      return reply.status(err.statusCode).send({ error: { code: err.code, message: err.message, ...err.extra } });
    }
    // Drizzle wraps driver errors; the PostgreSQL error is on `cause`.
    const pg = ((err as { cause?: unknown }).cause ?? err) as { code?: string; constraint?: string };
    if (pg.code === '23505') {
      const code = (pg.constraint && UNIQUE_CONSTRAINT_CODES[pg.constraint]) || 'conflict';
      return reply.status(409).send({ error: { code, message: 'Already exists' } });
    }
    const fe = err as { statusCode?: number; code?: string; message?: string };
    if (fe.statusCode === 429) return reply.status(429).send({ error: { code: 'rate_limited', message: 'Too many requests' } });
    if (fe.statusCode && fe.statusCode >= 400 && fe.statusCode < 500) {
      return reply.status(fe.statusCode).send({ error: { code: 'bad_request', message: fe.message ?? 'Bad request' } });
    }
    req.log.error({ err }, 'unhandled error');
    return reply.status(500).send({ error: { code: 'internal_error', message: 'Internal server error' } });
  });

  app.setNotFoundHandler((_req, reply) => reply.status(404).send({ error: { code: 'not_found', message: 'Not found' } }));

  app.get('/api/health', async () => ({ status: 'ok' }));

  // Ended free trials: notice to the owner, then deletion when unpaid (services/trialCleanup.ts).
  const sweep = () => sweepEndedTrials({ db: deps.db, mailer: deps.mailer, config, removeFiles: (id) => deps.storage.removeBusinessFiles(id) });
  app.get('/api/cron/trials', async (req, reply) => {
    if (config.CRON_SECRET && req.headers.authorization !== `Bearer ${config.CRON_SECRET}`) return reply.status(401).send({ error: { code: 'unauthorized', message: 'Unauthorized' } });
    return sweep();
  });
  // Between cron runs, the app checks by itself while it is used (never in tests, which run the sweep directly).
  if (config.NODE_ENV !== 'test' && config.TRIAL_SWEEP_MINUTES > 0) {
    let next = 0;
    app.addHook('onRequest', async (req) => {
      if (Date.now() < next || !req.url.startsWith('/api/')) return;
      next = Date.now() + config.TRIAL_SWEEP_MINUTES * 60_000;
      await sweep().catch((err) => req.log.error({ err }, 'trial sweep failed'));
    });
  }

  // Gravity Budget reminders (services/budgetNotify.ts): daily by cron, and hourly while the app is used.
  const remind = () => runBudgetNotifications(deps);
  app.get('/api/cron/budget-notify', async (req, reply) => {
    if (config.CRON_SECRET && req.headers.authorization !== `Bearer ${config.CRON_SECRET}`) return reply.status(401).send({ error: { code: 'unauthorized', message: 'Unauthorized' } });
    return remind();
  });
  if (config.NODE_ENV !== 'test') {
    let nextRemind = Date.now() + 60_000;
    app.addHook('onResponse', async (req) => {
      if (Date.now() < nextRemind || !req.url.startsWith('/api/')) return;
      nextRemind = Date.now() + 60 * 60_000;
      await remind().catch((err) => req.log.error({ err }, 'budget reminders failed'));
    });
  }
  // The Gravity Budget Android app asks for new reminders with its read-only key (no sign-in session).
  app.get('/api/budget-device/notifications', async (req, reply) => {
    const key = String(req.headers['x-alert-key'] ?? '');
    const raw = (req.query as { after?: string }).after;
    const after = raw === undefined ? null : Math.max(0, Number(raw) || 0);
    if (key.length < 20) return reply.status(401).send({ error: { code: 'unauthorized', message: 'Unauthorized' } });
    const out = await deviceNotifications(deps.db, key, after);
    if (!out) return reply.status(401).send({ error: { code: 'unauthorized', message: 'Unauthorized' } });
    return out;
  });

  const authRateLimit = opts.authRateLimit ?? (config.RATE_LIMIT_DISABLED ? 1_000_000 : 10);
  await app.register(superAdminRoutes, { prefix: '/api/superadmin', authRateLimit });
  await app.register(businessRoutes, { prefix: '/api', authRateLimit });
  await app.register(publicRoutes, { prefix: '/api/public', authRateLimit });

  return app;
}
