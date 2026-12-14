import { z } from 'zod';

const bool = z
  .string()
  .optional()
  .transform((v) => v === 'true' || v === '1');

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(4000),
  HOST: z.string().default('0.0.0.0'),
  DATABASE_URL: z.string().min(1),
  APP_URL: z.string().url().default('http://localhost:5173'),
  /** Gravity's own web address (optional). Gravity e-mails link there; without it they use APP_URL. */
  GRAVITY_APP_URL: z.string().url().optional(),
  /** Gravity Flow's own web address (optional). Flow e-mails link there; without it they use APP_URL. */
  FLOW_APP_URL: z.string().url().optional(),
  /** Gravity Budget's own web address (optional). Budget e-mails link there; without it they use APP_URL. */
  BUDGET_APP_URL: z.string().url().optional(),
  /** Theyo Fihaara's own web address (optional, e.g. https://theyo.oceanx.app). Its e-mails link there; without it they use APP_URL. */
  FUEL_APP_URL: z.string().url().optional(),
  /** OceanX Housekeeping (its own app and database). Super Admin manages it through its server-to-server API. */
  HOUSEKEEPING_API_URL: z.string().url().optional(),
  /** Shared secret for that API (the same value is OCEANX_PLATFORM_KEY in Housekeeping). Server only. */
  HOUSEKEEPING_PLATFORM_KEY: z.string().min(32).optional(),
  /** Super Admin's own web address (optional). When set, the Super Admin API answers only there, and its e-mails link there. */
  SUPERADMIN_APP_URL: z.string().url().optional(),
  /** Other addresses that also serve Super Admin, comma-separated host names (e.g. an older address the Windows app uses). */
  SUPERADMIN_HOSTS: z.string().optional(),
  APP_ENCRYPTION_KEY: z.string().optional(),
  COOKIE_SECURE: bool,
  TRUST_PROXY: z.coerce.number().int().min(0).default(0),
  BUSINESS_SESSION_IDLE_MINUTES: z.coerce.number().int().min(5).default(720),
  BUSINESS_SESSION_ABSOLUTE_HOURS: z.coerce.number().int().min(1).default(168),
  /** Gravity and Gravity Flow phone apps: sign in once. Ends after this many idle days, or at most this many days. */
  APP_SESSION_IDLE_DAYS: z.coerce.number().int().min(1).default(180),
  APP_SESSION_ABSOLUTE_DAYS: z.coerce.number().int().min(1).default(365),
  SUPERADMIN_SESSION_IDLE_MINUTES: z.coerce.number().int().min(5).default(30),
  SUPERADMIN_SESSION_ABSOLUTE_HOURS: z.coerce.number().int().min(1).default(12),
  /** OceanX Admin phone app (payments only): ends after this long unused; each use pushes the end this far ahead. */
  SUPERADMIN_PHONE_IDLE_DAYS: z.coerce.number().int().min(1).default(30),
  SUPERADMIN_PHONE_ABSOLUTE_DAYS: z.coerce.number().int().min(1).default(90),
  LOGIN_MAX_FAILURES: z.coerce.number().int().min(1).default(5),
  LOGIN_LOCK_MINUTES: z.coerce.number().int().min(1).default(15),
  MAIL_TRANSPORT: z.enum(['log', 'smtp', 'memory']).default('log'),
  SMTP_URL: z.string().optional(),
  MAIL_FROM: z.string().default('OceanX <no-reply@example.com>'),
  RATE_LIMIT_DISABLED: bool,
  /** Demo deployments without SMTP: allow MAIL_TRANSPORT=log in production (emails are only logged). */
  ALLOW_LOG_MAIL: bool,
  STORAGE_DIR: z.string().default('./storage'),
  /** fs = STORAGE_DIR on disk; db = PostgreSQL stored_files table (serverless hosts without a persistent disk). */
  STORAGE_DRIVER: z.enum(['fs', 'db']).default('fs'),
  /** Viber credit messages transport (see services/viber/provider.ts). Credentials only via environment. */
  VIBER_PROVIDER: z.enum(['none', 'log', 'memory', 'infobip', 'webhook']).default('log'),
  VIBER_API_URL: z.string().url().optional(),
  VIBER_API_KEY: z.string().optional(),
  VIBER_SENDER: z.string().optional(),
  /** Vercel Cron sends it as "Authorization: Bearer <secret>" to /api/cron/*; when set, other callers are refused. */
  CRON_SECRET: z.string().optional(),
  /** Web Push keys for phone notifications (Gravity Budget). Optional: made once and kept in the database when not set. */
  VAPID_PUBLIC_KEY: z.string().optional(),
  VAPID_PRIVATE_KEY: z.string().optional(),
  /** Contact for push services (a mailto: or https: address); the Budget address is used when not set. */
  VAPID_SUBJECT: z.string().optional(),
  /** Also check ended free trials (notice + deletion) at most this often while the app is in use. 0 = only by cron. */
  TRIAL_SWEEP_MINUTES: z.coerce.number().int().min(0).default(15),
});

export type AppConfig = z.infer<typeof envSchema> & { encryptionKey: Buffer };

export function loadConfig(overrides: Record<string, string | undefined> = {}): AppConfig {
  const parsed = envSchema.safeParse({ ...process.env, ...overrides });
  if (!parsed.success) {
    throw new Error(`Invalid environment configuration:\n${parsed.error.issues.map((i) => `  ${i.path.join('.')}: ${i.message}`).join('\n')}`);
  }
  const env = parsed.data;
  let encryptionKey: Buffer;
  if (env.APP_ENCRYPTION_KEY) {
    encryptionKey = Buffer.from(env.APP_ENCRYPTION_KEY, 'base64');
    if (encryptionKey.length !== 32) throw new Error('APP_ENCRYPTION_KEY must be 32 bytes (base64 encoded).');
  } else if (env.NODE_ENV === 'production') {
    throw new Error('APP_ENCRYPTION_KEY is required in production.');
  } else {
    // Development/test only: deterministic per-database key so restarts keep TOTP secrets readable.
    encryptionKey = Buffer.alloc(32, 0x5a);
  }
  if (env.NODE_ENV === 'production') {
    if (!env.COOKIE_SECURE) throw new Error('COOKIE_SECURE must be true in production.');
    if (env.MAIL_TRANSPORT !== 'smtp' && !(env.MAIL_TRANSPORT === 'log' && env.ALLOW_LOG_MAIL)) throw new Error('MAIL_TRANSPORT must be "smtp" in production (or "log" with ALLOW_LOG_MAIL=true for demos).');
  }
  return { ...env, encryptionKey };
}

/** Where a product's customers use the app: Gravity has its own address when GRAVITY_APP_URL is set. */
export function appUrlFor(config: { APP_URL: string; GRAVITY_APP_URL?: string; FLOW_APP_URL?: string; BUDGET_APP_URL?: string; FUEL_APP_URL?: string }, product: string | null | undefined) {
  if (product === 'gravity' && config.GRAVITY_APP_URL) return config.GRAVITY_APP_URL;
  if (product === 'flow' && config.FLOW_APP_URL) return config.FLOW_APP_URL;
  if (product === 'budget' && config.BUDGET_APP_URL) return config.BUDGET_APP_URL;
  if (product === 'fuel' && config.FUEL_APP_URL) return config.FUEL_APP_URL;
  return config.APP_URL;
}

/** Where Super Admin is used: its own address when SUPERADMIN_APP_URL is set. */
export function superAdminUrl(config: { APP_URL: string; SUPERADMIN_APP_URL?: string }) {
  return config.SUPERADMIN_APP_URL ?? config.APP_URL;
}
