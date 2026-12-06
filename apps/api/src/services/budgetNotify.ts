import { createHash, randomBytes } from 'node:crypto';
import { and, desc, eq, gt, gte, inArray, isNotNull, isNull, lte, or, sql } from 'drizzle-orm';
import webpush from 'web-push';
import { budgetNotifySchema, daysInMonth, defaultBudgetNotify, type BudgetNotify, type BudgetNotifyKind } from '@oceanx/shared';
import type { DB, Executor } from '../db/client';
import { budgetCategories, budgetEntries, budgetSalaryLoans, businesses, deviceAlertKeys, notifications, platformSettings, pushSubscriptions, subscriptions, users } from '../db/schema';
import type { Mailer } from '../lib/mailer';
import { businessToday } from '../lib/tenant';
import { tr } from '../lib/tr';
import { appUrlFor, type AppConfig } from '../config';
import { budgetOverview } from '../routes/business/budget';

/**
 * Gravity Budget reminders: bills due, salary day, spending limits, a weekly summary and the plan ending.
 * A daily schedule (and the app itself, while in use) makes them; each is kept as an in-app notification (the bell),
 * sent to the person's phones (Web Push; the Android app also asks for them) and, when no phone is set up, by email.
 * A reminder has a dedupe key, so it is made and sent once.
 */

type Cfg = Pick<AppConfig, 'APP_URL' | 'BUDGET_APP_URL' | 'MAIL_FROM' | 'VAPID_PUBLIC_KEY' | 'VAPID_PRIVATE_KEY' | 'VAPID_SUBJECT'> & Partial<AppConfig>;
export interface NotifyDeps {
  db: DB;
  mailer: Mailer;
  config: Cfg;
}

interface Draft {
  kind: BudgetNotifyKind;
  dedupe: string;
  key: string;
  params: Record<string, string | number>;
  link: string;
}

export function budgetNotifyPrefs(raw: unknown): BudgetNotify {
  const parsed = budgetNotifySchema.partial().safeParse(raw ?? {});
  return { ...defaultBudgetNotify(), ...(parsed.success ? parsed.data : {}) };
}

const money = (currency: string, minor: number) =>
  `${currency === 'MVR' ? 'Rf' : currency} ${(minor / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const catName = (lang: string, c: { name: string; key: string | null }) => (c.key ? tr(lang, `budget.starter.${c.key}`) : c.name);

// ------------------------------------------------------------------ keys

/** The server's Web Push keys: from the environment if set, otherwise made once and kept in the database. */
export async function vapidKeys(db: Executor, config: Cfg): Promise<{ publicKey: string; privateKey: string }> {
  if (config.VAPID_PUBLIC_KEY && config.VAPID_PRIVATE_KEY) return { publicKey: config.VAPID_PUBLIC_KEY, privateKey: config.VAPID_PRIVATE_KEY };
  const read = async () => {
    const [row] = await db.select({ value: platformSettings.value }).from(platformSettings).where(eq(platformSettings.key, 'vapidKeys'));
    return row?.value as { publicKey: string; privateKey: string } | undefined;
  };
  const had = await read();
  if (had?.publicKey) return had;
  await db.insert(platformSettings).values({ key: 'vapidKeys', value: webpush.generateVAPIDKeys() }).onConflictDoNothing();
  return (await read())!;
}

const hashKey = (key: string) => createHash('sha256').update(key).digest('hex');

/** A new read-only key for one phone app (Android). Only its hash is stored. */
export async function createDeviceKey(db: Executor, businessId: string, userId: string) {
  const key = randomBytes(32).toString('base64url');
  await db.insert(deviceAlertKeys).values({ businessId, userId, keyHash: hashKey(key) });
  return key;
}

/** The phone app's check: new reminders since `after` (null: the first check, which only learns where to start). */
export async function deviceNotifications(db: Executor, key: string, after: number | null) {
  const [k] = await db
    .select()
    .from(deviceAlertKeys)
    .where(and(eq(deviceAlertKeys.keyHash, hashKey(key)), isNull(deviceAlertKeys.revokedAt)));
  if (!k) return null;
  await db.update(deviceAlertKeys).set({ lastSeenAt: new Date() }).where(eq(deviceAlertKeys.id, k.id));
  const [u] = await db.select({ language: users.language }).from(users).where(eq(users.id, k.userId));
  const lang = u?.language ?? 'en';
  const mine = and(eq(notifications.userId, k.userId), isNotNull(notifications.dedupeKey));
  if (after === null) {
    const [last] = await db.select({ id: notifications.id }).from(notifications).where(mine).orderBy(desc(notifications.id)).limit(1);
    return { latestId: last?.id ?? 0, items: [] };
  }
  const rows = await db
    .select()
    .from(notifications)
    .where(and(mine, gt(notifications.id, after), gte(notifications.createdAt, new Date(Date.now() - 2 * 86_400_000))))
    .orderBy(notifications.id)
    .limit(5);
  return {
    latestId: rows.length ? rows[rows.length - 1]!.id : after,
    items: rows.map((r) => ({ id: r.id, title: tr(lang, `${r.key}_title`, r.params as Record<string, string>), body: tr(lang, r.key, r.params as Record<string, string>), link: r.link ?? '/' })),
  };
}

// ------------------------------------------------------------------ what to remind

async function salaryLoanCut(db: Executor, businessId: string) {
  const loans = await db
    .select({ id: budgetSalaryLoans.id, due: budgetSalaryLoans.amountDue, monthly: budgetSalaryLoans.monthlyAmount })
    .from(budgetSalaryLoans)
    .where(and(eq(budgetSalaryLoans.businessId, businessId), isNull(budgetSalaryLoans.deletedAt), eq(budgetSalaryLoans.isActive, true)));
  if (!loans.length) return 0;
  const paid = await db
    .select({ id: budgetEntries.salaryLoanId, sum: sql<string>`coalesce(sum(${budgetEntries.amount}),0)` })
    .from(budgetEntries)
    .where(and(eq(budgetEntries.businessId, businessId), isNull(budgetEntries.deletedAt), inArray(budgetEntries.salaryLoanId, loans.map((l) => l.id))))
    .groupBy(budgetEntries.salaryLoanId);
  const by = new Map(paid.map((p) => [p.id, Number(p.sum)]));
  return loans.reduce((a, l) => a + Math.min(l.monthly, Math.max(0, l.due - (by.get(l.id) ?? 0))), 0);
}

async function salaryAddedThisMonth(db: Executor, businessId: string, month: string) {
  const [r] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(budgetEntries)
    .innerJoin(budgetCategories, and(eq(budgetCategories.id, budgetEntries.categoryId), eq(budgetCategories.businessId, budgetEntries.businessId)))
    .where(
      and(
        eq(budgetEntries.businessId, businessId),
        isNull(budgetEntries.deletedAt),
        eq(budgetEntries.kind, 'income'),
        eq(budgetCategories.key, 'salary'),
        gte(budgetEntries.occurredOn, `${month}-01`),
        lte(budgetEntries.occurredOn, `${month}-31`),
      ),
    );
  return (r?.n ?? 0) > 0;
}

interface Account {
  id: string;
  currency: string;
  timezone: string;
  salaryLoans: boolean;
  prefs: BudgetNotify;
  owner: { id: string; email: string; name: string; language: string };
  sub: { status: string; currentPeriodEnd: Date } | null;
}

/** The reminders due today for one account (only the kinds the person keeps on). */
async function draftsFor(db: Executor, a: Account, today: string, only?: BudgetNotifyKind[]): Promise<Draft[]> {
  const want = (k: BudgetNotifyKind) => a.prefs[k] && (!only || only.includes(k));
  const lang = a.owner.language;
  const month = today.slice(0, 7);
  const out: Draft[] = [];
  const ov = want('bills') || want('limits') || want('weekly') ? await budgetOverview(db, a.id, month, today) : null;

  if (ov && want('bills')) {
    for (const b of ov.bills) {
      if (b.paid || b.dueInDays === null) continue;
      if (b.dueInDays === 0) out.push({ kind: 'bills', dedupe: `bill:${b.id}:${b.dueDate}:today`, key: 'budget.notify.bill_today', params: { name: b.name, amount: money(a.currency, b.amount) }, link: '/' });
      else if (b.dueInDays > 0 && b.dueInDays <= 2) out.push({ kind: 'bills', dedupe: `bill:${b.id}:${b.dueDate}:soon`, key: 'budget.notify.bill_soon', params: { name: b.name, amount: money(a.currency, b.amount), count: b.dueInDays }, link: '/' });
    }
  }

  if (ov && want('limits')) {
    for (const c of ov.categories) {
      if (c.limit === null || c.limit <= 0) continue;
      const name = catName(lang, c);
      if (c.spent > c.limit) out.push({ kind: 'limits', dedupe: `limit:${c.id}:${month}:over`, key: 'budget.notify.limit_over', params: { name, amount: money(a.currency, c.spent - c.limit) }, link: '/' });
      else if (c.spent >= c.limit * 0.8) out.push({ kind: 'limits', dedupe: `limit:${c.id}:${month}:near`, key: 'budget.notify.limit_near', params: { name, percent: Math.floor((c.spent * 100) / c.limit), amount: money(a.currency, c.limit - c.spent) }, link: '/' });
    }
  }

  if (want('salary') && a.prefs.salaryDay) {
    const day = Math.min(a.prefs.salaryDay, daysInMonth(month));
    if (Number(today.slice(8)) === day && !(await salaryAddedThisMonth(db, a.id, month))) {
      const cut = a.salaryLoans ? await salaryLoanCut(db, a.id) : 0;
      out.push(
        cut > 0
          ? { kind: 'salary', dedupe: `salary:${month}`, key: 'budget.notify.salary_loans', params: { amount: money(a.currency, cut) }, link: '/' }
          : { kind: 'salary', dedupe: `salary:${month}`, key: 'budget.notify.salary', params: {}, link: '/' },
      );
    }
  }

  // Weekly: on Sunday, what was spent in the last 7 days of this month and what is left.
  if (ov && want('weekly') && new Date(`${today}T12:00:00Z`).getUTCDay() === 0 && (ov.totals.spent > 0 || ov.totals.income > 0)) {
    const from = new Date(Date.parse(`${today}T12:00:00Z`) - 6 * 86_400_000).toISOString().slice(0, 10);
    const week = ov.days.filter((d) => d.date >= from && d.date <= today).reduce((s, d) => s + d.spent, 0);
    out.push({ kind: 'weekly', dedupe: `weekly:${today}`, key: 'budget.notify.weekly', params: { spent: money(a.currency, week), left: money(a.currency, ov.totals.left) }, link: '/' });
  }

  // A paid plan ending within 3 days (a trial shows its own banner).
  if (want('plan') && a.sub && a.sub.status === 'active') {
    const days = Math.ceil((a.sub.currentPeriodEnd.getTime() - Date.now()) / 86_400_000);
    if (days >= 0 && days <= 3) out.push({ kind: 'plan', dedupe: `plan:${a.sub.currentPeriodEnd.toISOString().slice(0, 10)}`, key: 'budget.notify.plan', params: { count: Math.max(1, days) }, link: '/billing' });
  }
  return out;
}

// ------------------------------------------------------------------ sending

async function deliver(deps: NotifyDeps, a: Account, d: Draft) {
  const { db, mailer, config } = deps;
  const lang = a.owner.language;
  const title = tr(lang, `${d.key}_title`, d.params);
  const body = tr(lang, d.key, d.params);
  const subs = await db.select().from(pushSubscriptions).where(eq(pushSubscriptions.userId, a.owner.id));
  let pushed = false;
  if (subs.length) {
    const keys = await vapidKeys(db, config);
    const subject = config.VAPID_SUBJECT || appUrlFor(config, 'budget');
    const payload = JSON.stringify({ title, body, url: d.link, tag: d.dedupe });
    for (const s of subs) {
      try {
        await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, {
          TTL: 86_400,
          vapidDetails: { subject, publicKey: keys.publicKey, privateKey: keys.privateKey },
        });
        pushed = true;
        await db.update(pushSubscriptions).set({ lastOkAt: new Date() }).where(eq(pushSubscriptions.id, s.id));
      } catch (err) {
        const status = (err as { statusCode?: number }).statusCode;
        // The browser removed it (app uninstalled or notifications turned off): forget it.
        if (status === 404 || status === 410) await db.delete(pushSubscriptions).where(eq(pushSubscriptions.id, s.id));
      }
    }
  }
  // Email only as a backup: when no phone gets notifications (no working push, no Android app checking lately).
  if (!pushed && a.prefs.email && d.kind !== 'limits' && a.owner.email) {
    const [dev] = await db
      .select({ id: deviceAlertKeys.id })
      .from(deviceAlertKeys)
      .where(and(eq(deviceAlertKeys.userId, a.owner.id), isNull(deviceAlertKeys.revokedAt), gte(deviceAlertKeys.lastSeenAt, new Date(Date.now() - 3 * 86_400_000))))
      .limit(1);
    if (!dev) {
      const url = appUrlFor(config, 'budget');
      await mailer
        .send({ to: a.owner.email, subject: `${title} · Gravity Budget`, text: `${body}\n\n${url}${d.link === '/' ? '' : d.link}\n\n${tr(lang, 'budget.notify.email_footer')}` })
        .catch(() => undefined);
    }
  }
}

/** Make and send the reminders in `drafts` that were not sent before. */
async function send(deps: NotifyDeps, a: Account, drafts: Draft[]) {
  let created = 0;
  for (const d of drafts) {
    const [row] = await deps.db
      .insert(notifications)
      .values({ businessId: a.id, userId: a.owner.id, key: d.key, params: d.params, link: d.link, dedupeKey: d.dedupe })
      .onConflictDoNothing()
      .returning({ id: notifications.id });
    if (!row) continue;
    created++;
    await deliver(deps, a, d);
  }
  return created;
}

async function accounts(db: Executor, businessId?: string): Promise<Account[]> {
  const rows = await db
    .select({ b: businesses, owner: { id: users.id, email: users.email, name: users.name, language: users.language }, sub: { status: subscriptions.status, currentPeriodEnd: subscriptions.currentPeriodEnd } })
    .from(businesses)
    .innerJoin(users, and(eq(users.businessId, businesses.id), eq(users.isOwner, true), isNull(users.deletedAt), eq(users.isActive, true)))
    .leftJoin(subscriptions, eq(subscriptions.businessId, businesses.id))
    .where(
      and(
        eq(businesses.product, 'budget'),
        eq(businesses.status, 'active'),
        isNull(businesses.deletedAt),
        businessId ? eq(businesses.id, businessId) : undefined,
        // Only accounts that can use the app (trial or paid, not ended).
        or(isNull(subscriptions.id), gt(subscriptions.currentPeriodEnd, new Date())),
      ),
    );
  return rows.map((r) => ({
    id: r.b.id,
    currency: r.b.currency,
    timezone: r.b.timezone,
    salaryLoans: r.b.budgetSalaryLoans,
    prefs: budgetNotifyPrefs(r.b.budgetNotify),
    owner: r.owner,
    sub: r.sub?.currentPeriodEnd ? { status: r.sub.status, currentPeriodEnd: r.sub.currentPeriodEnd } : null,
  }));
}

/** The daily run: every Gravity Budget account's reminders for today (in its own time zone). */
export async function runBudgetNotifications(deps: NotifyDeps, now = new Date()) {
  let created = 0;
  let checked = 0;
  for (const a of await accounts(deps.db)) {
    checked++;
    try {
      created += await send(deps, a, await draftsFor(deps.db, a, businessToday(a.timezone, now)));
    } catch {
      // One account's problem never stops the others.
    }
  }
  return { checked, created };
}

/** Right after spending is written: a limit passed (or nearly) is told at once, not the next morning. */
export async function notifyBudgetLimitsNow(deps: NotifyDeps, businessId: string) {
  const [a] = await accounts(deps.db, businessId);
  if (!a || !a.prefs.limits) return 0;
  return send(deps, a, await draftsFor(deps.db, a, businessToday(a.timezone), ['limits']));
}

/** "Send a test": one notification to every phone and (as a backup) email, so the person sees it works. */
export async function sendTestNotification(deps: NotifyDeps, businessId: string) {
  const [a] = await accounts(deps.db, businessId);
  if (!a) return false;
  const d: Draft = { kind: 'bills', dedupe: `test:${Date.now()}`, key: 'budget.notify.test', params: {}, link: '/' };
  await send(deps, { ...a, prefs: { ...a.prefs, email: false } }, [d]);
  return true;
}
