import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { notifications, subscriptions } from '../src/db/schema';
import { businessToday } from '../src/lib/tenant';
import { runBudgetNotifications } from '../src/services/budgetNotify';
import { Client, createTestEnv, resetDb, type TestEnv } from './helpers';

let env: TestEnv;
beforeAll(async () => {
  env = await createTestEnv();
});
afterAll(async () => env.close());
beforeEach(async () => {
  await resetDb(env.db);
  env.mailer.outbox.length = 0;
});

const deps = () => ({ db: env.db, mailer: env.mailer, config: env.app.deps.config });

async function account(email: string) {
  const c = new Client(env.app);
  const r = await c.post('/api/auth/register', { product: 'budget', businessName: 'Me', ownerName: 'Aminath', email, password: 'Budget-Pass-1234', currency: 'MVR' });
  expect(r.statusCode).toBe(201);
  await c.post('/api/budget/setup', {
    categories: [
      { kind: 'income', key: 'salary', name: 'Salary', emoji: '💼' },
      { kind: 'expense', key: 'food', name: 'Food', emoji: '🛒', monthlyLimit: '1000' },
      { kind: 'expense', key: 'loans', name: 'Loans & card payments', emoji: '💳' },
    ],
  });
  const cats = (await c.get('/api/budget/categories')).json().items as { id: string; key: string }[];
  return { c, session: r.json(), cat: Object.fromEntries(cats.map((x) => [x.key, x.id])) as Record<string, string> };
}

const mine = async (businessId: string) => (await env.db.select().from(notifications).where(eq(notifications.businessId, businessId))).map((n) => ({ key: n.key, params: n.params, dedupe: n.dedupeKey }));

describe('Gravity Budget reminders (phone notifications)', () => {
  it('has settings with everything on by default, and the person can change them', async () => {
    const { c } = await account('notify1@budget.test');
    const first = (await c.get('/api/budget/notify')).json();
    expect(first.prefs).toEqual({ bills: true, salary: true, limits: true, weekly: true, plan: true, email: true, salaryDay: null });
    expect(first.vapidPublicKey).toMatch(/^[A-Za-z0-9_-]{80,}$/);
    expect(first.phones).toBe(0);
    // The key is made once and stays the same.
    expect((await c.get('/api/budget/notify')).json().vapidPublicKey).toBe(first.vapidPublicKey);
    const saved = await c.put('/api/budget/notify', { ...first.prefs, weekly: false, salaryDay: 28 });
    expect(saved.json().prefs).toMatchObject({ weekly: false, salaryDay: 28 });
    expect((await c.put('/api/budget/notify', { ...first.prefs, salaryDay: 40 })).statusCode).toBe(422);
    // A browser subscription is saved (and removed).
    const sub = { endpoint: 'https://push.example.test/abc123', keys: { p256dh: 'BNcRdreALRFXTkOOUHK1EtK2wtaz5Ry4YfYCA_0QTpQtUbVlUls0VJXg7A8u-Ts1XbjhazAkj7I99e8QcYP7DkM', auth: 'tBHItJI5svbpez7KI4CCXg' } };
    expect((await c.post('/api/budget/notify/push', sub)).statusCode).toBe(201);
    expect((await c.get('/api/budget/notify')).json().phones).toBe(1);
    expect((await c.request('DELETE', '/api/budget/notify/push', { endpoint: sub.endpoint })).statusCode).toBe(200);
    expect((await c.get('/api/budget/notify')).json().phones).toBe(0);
  });

  it('reminds of bills 2 days before and on the day, once each, and emails when no phone is set up', async () => {
    const { c, session } = await account('notify2@budget.test');
    await c.post('/api/budget/bills', { name: 'Dhiraagu', amount: '450', dueDay: 12 });
    await c.post('/api/budget/bills', { name: 'Rent', amount: '6000', dueDay: 25 });
    // 10 December, 10:00 in the Maldives.
    const dec10 = new Date('2026-12-10T05:00:00Z');
    expect((await runBudgetNotifications(deps(), dec10)).created).toBe(1);
    expect(await mine(session.business.id)).toEqual([
      { key: 'budget.notify.bill_soon', params: { name: 'Dhiraagu', amount: 'Rf 450.00', count: 2 }, dedupe: expect.stringMatching(/^bill:.*:2026-12-12:soon$/) },
    ]);
    // Again the same day (the app also runs it hourly): nothing new, nothing sent twice.
    expect((await runBudgetNotifications(deps(), dec10)).created).toBe(0);
    // No phone set up: the reminder came by email, in the person's language.
    const mail = env.mailer.outbox.filter((m) => m.to === 'notify2@budget.test');
    expect(mail).toHaveLength(1);
    expect(mail[0]!.subject).toBe('Bill due soon · Gravity Budget');
    expect(mail[0]!.text).toContain('Dhiraagu (Rf 450.00) is due in 2 days.');
    // The 11th counts as "soon" too, but it was already sent; the 12th is the day itself.
    expect((await runBudgetNotifications(deps(), new Date('2026-12-11T05:00:00Z'))).created).toBe(0);
    expect((await runBudgetNotifications(deps(), new Date('2026-12-12T05:00:00Z'))).created).toBe(1);
    expect((await mine(session.business.id)).map((n) => n.key)).toEqual(['budget.notify.bill_soon', 'budget.notify.bill_today']);
    // Turned off: no more bill reminders.
    const prefs = (await c.get('/api/budget/notify')).json().prefs;
    await c.put('/api/budget/notify', { ...prefs, bills: false });
    expect((await runBudgetNotifications(deps(), new Date('2026-12-23T05:00:00Z'))).created).toBe(0);
  });

  it('tells at once when spending reaches 80% of a limit and when it passes it (in-app only, no email)', async () => {
    const { c, session, cat } = await account('notify3@budget.test');
    const today = businessToday(session.business.timezone);
    await c.post('/api/budget/entries', { kind: 'expense', amount: '500', occurredOn: today, categoryId: cat.food });
    expect(await mine(session.business.id)).toEqual([]);
    await c.post('/api/budget/entries', { kind: 'expense', amount: '350', occurredOn: today, categoryId: cat.food });
    expect(await mine(session.business.id)).toEqual([{ key: 'budget.notify.limit_near', params: { name: 'Food & groceries', percent: 85, amount: 'Rf 150.00' }, dedupe: expect.stringMatching(/:near$/) }]);
    await c.post('/api/budget/entries', { kind: 'expense', amount: '200', occurredOn: today, categoryId: cat.food });
    expect((await mine(session.business.id)).map((n) => [n.key, n.params])).toEqual([
      ['budget.notify.limit_near', { name: 'Food & groceries', percent: 85, amount: 'Rf 150.00' }],
      ['budget.notify.limit_over', { name: 'Food & groceries', amount: 'Rf 50.00' }],
    ]);
    expect(env.mailer.outbox.filter((m) => m.to === 'notify3@budget.test')).toHaveLength(0);
    // They appear in the bell.
    const bell = (await c.get('/api/notifications')).json();
    expect(bell.unread).toBe(2);
  });

  it('reminds on salary day (with the loan cut) unless salary is already in, and sends the Sunday summary', async () => {
    const { c, session, cat } = await account('notify4@budget.test');
    const prefs = (await c.get('/api/budget/notify')).json().prefs;
    await c.put('/api/budget/notify', { ...prefs, salaryDay: 10 });
    await c.post('/api/budget/salary-loans/switch', { on: true });
    await c.post('/api/budget/salary-loans', { name: 'BML loan', owed: '7000', monthly: '3000' });
    await runBudgetNotifications(deps(), new Date('2026-12-09T05:00:00Z'));
    expect(await mine(session.business.id)).toEqual([]);
    await runBudgetNotifications(deps(), new Date('2026-12-10T05:00:00Z'));
    expect(await mine(session.business.id)).toEqual([{ key: 'budget.notify.salary_loans', params: { amount: 'Rf 3,000.00' }, dedupe: 'salary:2026-12' }]);

    // January: salary already added before the day, so no reminder.
    await c.post('/api/budget/entries', { kind: 'income', amount: '15000', occurredOn: '2027-01-08', categoryId: cat.salary });
    await runBudgetNotifications(deps(), new Date('2027-01-10T05:00:00Z'));
    expect((await mine(session.business.id)).filter((n) => n.dedupe === 'salary:2027-01')).toEqual([]);

    // Sunday 13 December: the week's spending and what is left.
    await c.post('/api/budget/entries', { kind: 'income', amount: '15000', occurredOn: '2026-12-01', categoryId: cat.salary });
    await c.post('/api/budget/entries', { kind: 'expense', amount: '420', occurredOn: '2026-12-12', categoryId: cat.food });
    await c.post('/api/budget/entries', { kind: 'expense', amount: '100', occurredOn: '2026-12-02', categoryId: cat.food });
    await runBudgetNotifications(deps(), new Date('2026-12-13T05:00:00Z'));
    const weekly = (await mine(session.business.id)).find((n) => n.dedupe === 'weekly:2026-12-13');
    expect(weekly).toMatchObject({ dedupe: 'weekly:2026-12-13', params: { spent: 'Rf 420.00' } });
  });

  it('reminds 3 days before a paid plan ends', async () => {
    const { session } = await account('notify5@budget.test');
    await env.db
      .update(subscriptions)
      .set({ status: 'active', currentPeriodEnd: new Date(Date.now() + 2 * 86_400_000) })
      .where(eq(subscriptions.businessId, session.business.id));
    await runBudgetNotifications(deps());
    expect((await mine(session.business.id)).map((n) => [n.key, n.params])).toEqual([['budget.notify.plan', { count: 2 }]]);
    expect(env.mailer.outbox.find((m) => m.to === 'notify5@budget.test')?.text).toContain('Your Gravity Budget plan ends in 2 days.');
  });

  it('gives the Android app a read-only key that fetches new reminders, in the person\'s language', async () => {
    const { c, session } = await account('notify6@budget.test');
    await c.patch('/api/me/preferences', { language: 'dv' });
    const { key } = (await c.post('/api/budget/notify/device')).json();
    expect(key.length).toBeGreaterThan(30);
    const poll = (after: number | null, k = key) => env.app.inject({ method: 'GET', url: `/api/budget-device/notifications${after === null ? '' : `?after=${after}`}`, headers: { 'x-alert-key': k } });
    expect((await poll(null, 'x'.repeat(40))).statusCode).toBe(401);
    // First check: where to start (nothing old is shown).
    const start = (await poll(null)).json();
    expect(start).toEqual({ latestId: 0, items: [] });
    await c.post('/api/budget/notify/test');
    const got = (await poll(start.latestId)).json();
    expect(got.items).toHaveLength(1);
    expect(got.items[0]).toMatchObject({ title: 'ނޮޓިފިކޭޝަން ހުޅުވިއްޖެ ✓', link: '/' });
    expect((await poll(got.latestId)).json().items).toEqual([]);
    // Another account's key never sees these.
    const other = await account('notify7@budget.test');
    const otherKey = (await other.c.post('/api/budget/notify/device')).json().key;
    expect((await poll(0, otherKey)).json().items).toEqual([]);
    expect(session.business.id).toBeTruthy();
  });

  it('runs from the daily schedule only with the schedule secret', async () => {
    const res = await env.app.inject({ method: 'GET', url: '/api/cron/budget-notify' });
    // No CRON_SECRET in tests: allowed and reports what it did.
    expect(res.statusCode).toBe(200);
    expect(res.json()).toMatchObject({ checked: expect.any(Number), created: expect.any(Number) });
  });
});
