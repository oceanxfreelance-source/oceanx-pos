import type { AppConfig } from '../config';
import { AppError } from '../lib/errors';

/**
 * OceanX Housekeeping runs as its own app with its own database
 * (housekeeping.oceanx.app). Super Admin manages its customers, payments and
 * plan through Housekeeping's server-to-server API, which only answers to the
 * shared key. The key never reaches a browser: the web app talks to
 * /api/superadmin/housekeeping/*, and this module makes the call from the server.
 */
export interface HousekeepingLink {
  configured: boolean;
  url: string | null;
}

export function housekeepingLink(config: AppConfig): HousekeepingLink {
  const url = config.HOUSEKEEPING_API_URL ?? null;
  return { configured: !!(url && config.HOUSEKEEPING_PLATFORM_KEY), url };
}

const TIMEOUT_MS = 12_000;

/** The other app could not be reached, or is not set up: shown as "Housekeeping is not reachable". */
const unreachable = (reason: string) => new AppError('internal_error', 'OceanX Housekeeping is not reachable', { details: { housekeeping: reason } }, 502);

export interface HkCallOptions {
  method?: 'GET' | 'POST' | 'PUT';
  body?: unknown;
  /** Super admin's name, kept in Housekeeping's subscription history. */
  actor?: string;
  query?: Record<string, string | undefined>;
  timeoutMs?: number;
}

function endpoint(config: AppConfig, path: string, query?: Record<string, string | undefined>): URL {
  const base = config.HOUSEKEEPING_API_URL!.replace(/\/+$/, '');
  const url = new URL(`${base}/api/platform/${path.replace(/^\/+/, '')}`);
  for (const [k, v] of Object.entries(query ?? {})) if (v) url.searchParams.set(k, v);
  return url;
}

export async function hkCall<T>(config: AppConfig, path: string, opts: HkCallOptions = {}): Promise<T> {
  if (!housekeepingLink(config).configured) throw unreachable('not_configured');
  const method = opts.method ?? 'GET';
  const headers: Record<string, string> = {
    accept: 'application/json',
    authorization: `Bearer ${config.HOUSEKEEPING_PLATFORM_KEY}`,
  };
  if (opts.actor) headers['x-oceanx-actor'] = opts.actor.replace(/[^\x20-\x7e]/g, '').slice(0, 80);
  if (opts.body !== undefined) headers['content-type'] = 'application/json';
  let res: Response;
  try {
    res = await fetch(endpoint(config, path, opts.query), {
      method,
      headers,
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
      redirect: 'error',
      signal: AbortSignal.timeout(opts.timeoutMs ?? TIMEOUT_MS),
    });
  } catch {
    throw unreachable('network');
  }
  const data = (await res.json().catch(() => null)) as (T & { error?: string; fields?: Record<string, string> }) | null;
  if (res.ok && data) return data;
  const message = typeof data?.error === 'string' ? data.error : '';
  if (res.status === 400) {
    const fields = Object.fromEntries(Object.keys(data?.fields ?? {}).map((k) => [k, { code: 'invalid' }]));
    // A rule in Housekeeping said no (e.g. "This payment has already been reviewed"): pass its words on.
    throw new AppError('conflict', message || 'Not allowed', { fields, details: { message } }, 409);
  }
  // 404 on a known path means "no such record"; the API itself answers 404 to a wrong key too.
  if (res.status === 404 && message && message !== 'Not found') throw new AppError('not_found', message);
  if (res.status === 404) throw unreachable('rejected');
  throw unreachable(`status_${res.status}`);
}

/** A payment's receipt file from Housekeeping's storage, fetched on the server. */
export async function hkReceipt(config: AppConfig, paymentId: string): Promise<{ body: Buffer; contentType: string; name: string }> {
  const { url, name } = await hkCall<{ url: string; name: string }>(config, `payments/${paymentId}/receipt`);
  const expected = new URL(url);
  if (expected.protocol !== 'https:' && process.env.NODE_ENV === 'production') throw unreachable('receipt_url');
  let res: Response;
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch {
    throw unreachable('receipt');
  }
  if (!res.ok) throw new AppError('not_found', 'Receipt not found');
  const body = Buffer.from(await res.arrayBuffer());
  if (body.length > 20 * 1024 * 1024) throw new AppError('not_found', 'Receipt too large');
  return { body, contentType: res.headers.get('content-type') ?? 'application/octet-stream', name };
}
