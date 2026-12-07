import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { Client, createTestEnv, resetDb, type TestEnv } from './helpers';

let env: TestEnv;
beforeAll(async () => {
  env = await createTestEnv();
});
afterAll(async () => env.close());
beforeEach(async () => resetDb(env.db));

// A 1×1 PNG and a tiny PDF.
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
const PDF = Buffer.from('%PDF-1.4\n1 0 obj<<>>endobj\ntrailer<<>>\n%%EOF');

async function account(email: string) {
  const c = new Client(env.app);
  expect((await c.post('/api/auth/register', { product: 'budget', businessName: 'Me', ownerName: 'Aminath', email, password: 'Budget-Pass-1234', currency: 'MVR' })).statusCode).toBe(201);
  return c;
}
const upload = (c: Client, id: string, buf: Buffer, type: string) => c.request('POST', `/api/budget/entries/${id}/attachment`, buf, { 'content-type': type });

describe('Gravity Budget: optional slip or receipt on a record', () => {
  it('records save without a slip; a photo or PDF can be added, viewed, replaced and removed, on spending and income', async () => {
    const c = await account('slip1@budget.test');
    // Optional: no slip needed.
    const spend = (await c.post('/api/budget/entries', { kind: 'expense', amount: '120', occurredOn: '2026-12-07' })).json();
    const income = (await c.post('/api/budget/entries', { kind: 'income', amount: '15000', occurredOn: '2026-12-07' })).json();
    let list = (await c.get('/api/budget/entries?month=2026-12')).json().items as { id: string; hasAttachment: boolean }[];
    expect(list.every((e) => e.hasAttachment === false)).toBe(true);

    expect((await upload(c, spend.id, PNG, 'image/png')).statusCode).toBe(200);
    expect((await upload(c, income.id, PDF, 'application/pdf')).statusCode).toBe(200);
    list = (await c.get('/api/budget/entries?month=2026-12')).json().items;
    expect(list.find((e) => e.id === spend.id)?.hasAttachment).toBe(true);
    expect(list.find((e) => e.id === income.id)?.hasAttachment).toBe(true);
    const got = await c.get(`/api/budget/entries/${spend.id}/attachment`);
    expect(got.headers['content-type']).toBe('image/png');
    expect(got.rawPayload.equals(PNG)).toBe(true);
    expect((await c.get(`/api/budget/entries/${income.id}/attachment`)).headers['content-type']).toBe('application/pdf');

    // Replace with a PDF, then remove.
    expect((await upload(c, spend.id, PDF, 'application/pdf')).statusCode).toBe(200);
    expect((await c.get(`/api/budget/entries/${spend.id}/attachment`)).headers['content-type']).toBe('application/pdf');
    expect((await c.delete(`/api/budget/entries/${spend.id}/attachment`)).statusCode).toBe(200);
    expect((await c.get(`/api/budget/entries/${spend.id}/attachment`)).statusCode).toBe(404);
    // A file that is not a photo or PDF is refused, even when it claims to be one.
    expect((await upload(c, spend.id, Buffer.from('hello, not an image'), 'image/png')).statusCode).toBe(422);
  });

  it('keeps each account\'s slips private', async () => {
    const a = await account('slip2@budget.test');
    const b = await account('slip3@budget.test');
    const e = (await a.post('/api/budget/entries', { kind: 'expense', amount: '50', occurredOn: '2026-12-07' })).json();
    await upload(a, e.id, PNG, 'image/png');
    expect((await b.get(`/api/budget/entries/${e.id}/attachment`)).statusCode).toBe(404);
    expect((await upload(b, e.id, PNG, 'image/png')).statusCode).toBe(404);
    expect((await b.delete(`/api/budget/entries/${e.id}/attachment`)).statusCode).toBe(404);
  });
});
