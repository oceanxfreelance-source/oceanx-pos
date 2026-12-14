import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { desc, eq } from 'drizzle-orm';
import { activityLogs, hubVentures } from '../src/db/schema';
import { Client, createSuperAdmin, createTestEnv, loginSuperAdmin, resetDb, type TestEnv } from './helpers';

const HK = 'https://hk.test';
const KEY = 'k'.repeat(64);
const USER = '11111111-1111-4111-8111-111111111111';
const PAY = '22222222-2222-4222-8222-222222222222';

let env: TestEnv;
let sa: Client;
const realFetch = globalThis.fetch;
let calls: { url: string; method: string; headers: Record<string, string>; body: unknown }[] = [];

/** A stand-in for Housekeeping's /api/platform: checks the key like the real one. */
function fakeHousekeeping(handler: (path: string, method: string, body: unknown) => { status?: number; json?: unknown; bytes?: Buffer; type?: string }) {
  vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
    const url = String(input);
    if (!url.startsWith(HK)) return realFetch(input, init);
    const headers = Object.fromEntries(Object.entries((init?.headers ?? {}) as Record<string, string>).map(([k, v]) => [k.toLowerCase(), v]));
    const body = init?.body ? JSON.parse(String(init.body)) : undefined;
    calls.push({ url, method: init?.method ?? 'GET', headers, body });
    if (url.startsWith(`${HK}/files/`)) return new Response(new Uint8Array(Buffer.from('<html><script>alert(1)</script>')), { headers: { 'content-type': 'text/html' } });
    if (headers.authorization !== `Bearer ${KEY}`) return Response.json({ error: 'Not found' }, { status: 404 });
    const r = handler(new URL(url).pathname.replace('/api/platform/', ''), init?.method ?? 'GET', body);
    return Response.json(r.json ?? {}, { status: r.status ?? 200 });
  });
}

beforeAll(async () => {
  env = await createTestEnv({ env: { HOUSEKEEPING_API_URL: HK, HOUSEKEEPING_PLATFORM_KEY: KEY } });
});
afterAll(async () => env.close());
beforeEach(async () => {
  await resetDb(env.db);
  await createSuperAdmin(env.db);
  sa = await loginSuperAdmin(env);
  calls = [];
});
afterEach(() => vi.restoreAllMocks());

describe('OceanX Housekeeping console', () => {
  it('is a built-in project in the Hub', async () => {
    const [v] = await env.db.select().from(hubVentures).where(eq(hubVentures.kind, 'housekeeping'));
    expect(v?.name).toBe('OceanX Housekeeping');
  });

  it('needs a super admin sign-in', async () => {
    fakeHousekeeping(() => ({ json: {} }));
    expect((await new Client(env.app).get('/api/superadmin/housekeeping/accounts')).statusCode).toBe(401);
    expect(calls).toHaveLength(0);
  });

  it('lists customers through the platform API with the shared key, never exposing it', async () => {
    fakeHousekeeping((path) => (path === 'accounts' ? { json: { items: [{ id: USER, email: 'villa@hk.test' }] } } : { status: 404, json: { error: 'Not found' } }));
    const res = await sa.get('/api/superadmin/housekeeping/accounts?search=villa');
    expect(res.statusCode).toBe(200);
    expect(res.json().items[0].email).toBe('villa@hk.test');
    expect(calls[0]!.url).toBe(`${HK}/api/platform/accounts?search=villa`);
    expect(calls[0]!.headers.authorization).toBe(`Bearer ${KEY}`);
    expect(res.body).not.toContain(KEY);
    const status = (await sa.get('/api/superadmin/housekeeping/status')).json();
    expect(status).toEqual({ configured: true, url: HK });
  });

  it('approves a payment, names the admin, and records it in the activity log', async () => {
    fakeHousekeeping((path, method, body) => (path === `payments/${PAY}/review` && method === 'POST' ? { json: { id: PAY, status: (body as { approve: boolean }).approve ? 'verified' : 'rejected' } } : { status: 404, json: { error: 'Not found' } }));
    const res = await sa.post(`/api/superadmin/housekeeping/payments/${PAY}/review`, { approve: true, notes: 'Seen in BML' });
    expect(res.statusCode).toBe(200);
    expect(res.json().status).toBe('verified');
    expect(calls[0]!.headers['x-oceanx-actor']).toBeTruthy();
    const [log] = await env.db.select().from(activityLogs).orderBy(desc(activityLogs.createdAt)).limit(1);
    expect(log!.action).toBe('housekeeping.payment_approved');
  });

  it('requires a reason to reject, before asking Housekeeping', async () => {
    fakeHousekeeping(() => ({ json: {} }));
    const res = await sa.post(`/api/superadmin/housekeeping/payments/${PAY}/review`, { approve: false });
    expect(res.statusCode).toBe(422);
    expect(calls).toHaveLength(0);
  });

  it("passes on Housekeeping's own rule messages", async () => {
    fakeHousekeeping(() => ({ status: 400, json: { error: 'This payment has already been reviewed' } }));
    const res = await sa.post(`/api/superadmin/housekeeping/payments/${PAY}/review`, { approve: true });
    expect(res.statusCode).toBe(409);
    expect(res.json().error.details.message).toBe('This payment has already been reviewed');
  });

  it('validates plan prices and bank details', async () => {
    fakeHousekeeping((path, method, body) => ({ json: body ?? {} }));
    expect((await sa.put('/api/superadmin/housekeeping/settings', { monthly_price: -1, annual_price: 990, trial_days: 7 })).statusCode).toBe(422);
    const ok = await sa.put('/api/superadmin/housekeeping/settings', { monthly_price: 99, annual_price: 990, trial_days: 7, bank_name: 'BML', account_number: '7730000000000' });
    expect(ok.statusCode).toBe(200);
    expect(calls.at(-1)!.method).toBe('PUT');
  });

  it('never serves a receipt as a web page', async () => {
    fakeHousekeeping((path) => (path === `payments/${PAY}/receipt` ? { json: { url: `${HK}/files/r.html`, name: 'r.html' } } : { status: 404, json: { error: 'Not found' } }));
    const res = await sa.get(`/api/superadmin/housekeeping/payments/${PAY}/receipt`);
    expect(res.statusCode).toBe(200);
    expect(res.headers['content-type']).toBe('application/octet-stream');
    expect(res.headers['content-disposition']).toBe('attachment');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });

  it('says "not reachable" when Housekeeping refuses the key or is down', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => (String(input).startsWith(HK) ? Response.json({ error: 'Not found' }, { status: 404 }) : realFetch(input, init)));
    const res = await sa.get('/api/superadmin/housekeeping/overview');
    expect(res.statusCode).toBe(502);
    expect(res.json().error.details.housekeeping).toBe('rejected');
    vi.restoreAllMocks();
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      if (String(input).startsWith(HK)) throw new TypeError('fetch failed');
      return realFetch(input, init);
    });
    expect((await sa.get('/api/superadmin/housekeeping/overview')).json().error.details.housekeeping).toBe('network');
  });

  it('the Hub still opens when Housekeeping is down', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      if (String(input).startsWith(HK)) throw new TypeError('fetch failed');
      return realFetch(input, init);
    });
    const res = await sa.get('/api/superadmin/hub/ventures');
    expect(res.statusCode).toBe(200);
    expect(res.json().items.some((v: { kind: string }) => v.kind === 'housekeeping')).toBe(true);
  });
});
