import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { and, asc, count, desc, eq, gte, ilike, inArray, isNotNull, isNull, lte, or, sql, type SQL } from 'drizzle-orm';
import {
  addMonths,
  budgetBillPaySchema,
  budgetBillSchema,
  budgetCategorySchema,
  budgetCategoryUpdateSchema,
  budgetSetupCategorySchema,
  budgetEntrySchema,
  budgetGoalMoveSchema,
  budgetGoalSchema,
  budgetListQuerySchema,
  budgetSavingsMoveSchema,
  budgetWalletQuerySchema,
  budgetWalletsSchema,
  budgetSalaryLoanSchema,
  budgetNotifySchema,
  pushSubscriptionSchema,
  budgetSalaryLoansSwitchSchema,
  daysInMonth,
  monthSchema,
  PAID_WITH,
  type BudgetKind,
  type BudgetWallet,
} from '@oceanx/shared';
import type { Executor } from '../../db/client';
import { budgetBills, budgetCategories, budgetEntries, budgetGoalMoves, budgetGoals, budgetSalaryLoans, businesses, deviceAlertKeys, pushSubscriptions } from '../../db/schema';
import { budgetNotifyPrefs, createDeviceKey, notifyBudgetLimitsNow, sendTestNotification, vapidKeys } from '../../services/budgetNotify';
import { bizCtx, requirePermission } from '../../guards/business';
import { audit } from '../../lib/audit';
import { AppError, notFound } from '../../lib/errors';
import { idParam } from '../../lib/params';
import { actor, businessToday, own } from '../../lib/tenant';
import { parse } from '../../lib/validation';
import { contentTypeFor } from '../../lib/storage';

type Ctx = ReturnType<typeof bizCtx>;

const n = (v: unknown) => Number(v ?? 0);
const monthRange = (month: string) => ({ from: `${month}-01`, to: `${month}-${String(daysInMonth(month)).padStart(2, '0')}` });
const pad2 = (v: number) => String(v).padStart(2, '0');
/** A bill's due date in a month (day 31 in a 30-day month is the 30th). */
const dueDate = (month: string, dueDay: number) => `${month}-${pad2(Math.min(dueDay, daysInMonth(month)))}`;
const dayDiff = (a: string, b: string) => Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${b}T00:00:00Z`)) / 86_400_000);
/** Whole months from `today` to `target` (at least 1 when the date is still ahead). */
const monthsUntil = (today: string, target: string) => {
  const [ty, tm, td] = today.split('-').map(Number) as [number, number, number];
  const [gy, gm, gd] = target.split('-').map(Number) as [number, number, number];
  const months = (gy - ty) * 12 + (gm - tm) + (gd >= td ? 1 : 0);
  return Math.max(0, months);
};

/** One advice line for the person: a code the app translates, with its numbers. */
export interface Insight {
  code: string;
  tone: 'bad' | 'warn' | 'good' | 'info';
  params: Record<string, string | number>;
}

/**
 * Everything the home screen needs for one month: money in, money out, money put into goals and what is left;
 * every spending category against its monthly limit and last month; the month's bills (paid or not); spending
 * day by day; and plain-language advice. For the current month also the safe amount to spend per day.
 */
export async function budgetOverview(db: Executor, businessId: string, month: string, today: string, wallet: BudgetWallet = 'main') {
  const { from, to } = monthRange(month);
  const prev = addMonths(month, -1);
  const prevRange = monthRange(prev);
  // One money at a time: the main currency, or the dollars kept apart (never mixed, never exchanged).
  const live = and(eq(budgetEntries.businessId, businessId), isNull(budgetEntries.deletedAt), eq(budgetEntries.wallet, wallet));

  const [cats, sums, prevSums, daily, paidWith, saved, bills, paidBills] = await Promise.all([
    db
      .select()
      .from(budgetCategories)
      .where(and(eq(budgetCategories.businessId, businessId), isNull(budgetCategories.deletedAt), eq(budgetCategories.wallet, wallet)))
      .orderBy(asc(budgetCategories.sortOrder), asc(budgetCategories.name)),
    db
      .select({ kind: budgetEntries.kind, categoryId: budgetEntries.categoryId, total: sql<string>`sum(${budgetEntries.amount})::text`, n: count() })
      .from(budgetEntries)
      .where(and(live, gte(budgetEntries.occurredOn, from), lte(budgetEntries.occurredOn, to)))
      .groupBy(budgetEntries.kind, budgetEntries.categoryId),
    db
      .select({ kind: budgetEntries.kind, categoryId: budgetEntries.categoryId, total: sql<string>`sum(${budgetEntries.amount})::text` })
      .from(budgetEntries)
      .where(and(live, gte(budgetEntries.occurredOn, prevRange.from), lte(budgetEntries.occurredOn, prevRange.to)))
      .groupBy(budgetEntries.kind, budgetEntries.categoryId),
    db
      .select({ day: budgetEntries.occurredOn, total: sql<string>`sum(${budgetEntries.amount})::text` })
      .from(budgetEntries)
      .where(and(live, eq(budgetEntries.kind, 'expense'), gte(budgetEntries.occurredOn, from), lte(budgetEntries.occurredOn, to)))
      .groupBy(budgetEntries.occurredOn),
    db
      .select({ paidWith: budgetEntries.paidWith, total: sql<string>`sum(${budgetEntries.amount})::text` })
      .from(budgetEntries)
      .where(and(live, eq(budgetEntries.kind, 'expense'), gte(budgetEntries.occurredOn, from), lte(budgetEntries.occurredOn, to)))
      .groupBy(budgetEntries.paidWith),
    db
      .select({ total: sql<string>`coalesce(sum(${budgetGoalMoves.amount}),0)::text` })
      .from(budgetGoalMoves)
      .innerJoin(budgetGoals, and(eq(budgetGoals.id, budgetGoalMoves.goalId), isNull(budgetGoals.deletedAt), eq(budgetGoals.wallet, wallet)))
      .where(and(eq(budgetGoalMoves.businessId, businessId), gte(budgetGoalMoves.occurredOn, from), lte(budgetGoalMoves.occurredOn, to))),
    db
      .select()
      .from(budgetBills)
      // Bills are in the main currency.
      .where(and(eq(budgetBills.businessId, businessId), isNull(budgetBills.deletedAt), eq(budgetBills.isActive, true), sql`${wallet} = 'main'`))
      .orderBy(asc(budgetBills.dueDay), asc(budgetBills.name)),
    db
      .select({ id: budgetEntries.id, billId: budgetEntries.billId, amount: budgetEntries.amount, occurredOn: budgetEntries.occurredOn })
      .from(budgetEntries)
      .where(and(live, isNotNull(budgetEntries.billId), gte(budgetEntries.occurredOn, from), lte(budgetEntries.occurredOn, to))),
  ]);

  const sum = (rows: { kind: string; total: string }[], kind: BudgetKind) => rows.filter((r) => r.kind === kind).reduce((s, r) => s + n(r.total), 0);
  const income = sum(sums, 'income');
  const spent = sum(sums, 'expense');
  const savedNet = n(saved[0]?.total);
  const left = income - spent - savedNet;
  const prevIncome = sum(prevSums, 'income');
  const prevSpent = sum(prevSums, 'expense');

  const spentBy = new Map<string | null, number>();
  for (const r of sums) if (r.kind === 'expense') spentBy.set(r.categoryId, n(r.total));
  const prevBy = new Map<string | null, number>();
  for (const r of prevSums) if (r.kind === 'expense') prevBy.set(r.categoryId, n(r.total));
  const incomeBy = new Map<string | null, number>();
  for (const r of sums) if (r.kind === 'income') incomeBy.set(r.categoryId, n(r.total));

  const categories = cats
    .filter((c) => c.kind === 'expense')
    .map((c) => {
      const s = spentBy.get(c.id) ?? 0;
      return { id: c.id, name: c.name, key: c.key, emoji: c.emoji, limit: c.monthlyLimit, spent: s, lastMonth: prevBy.get(c.id) ?? 0, left: c.monthlyLimit === null ? null : c.monthlyLimit - s };
    });
  // Spending in a removed category, or with no category, still counts (shown as "Other").
  const known = new Set(categories.map((c) => c.id));
  const otherSpent = [...spentBy.entries()].filter(([id]) => id === null || !known.has(id)).reduce((s, [, v]) => s + v, 0);
  const otherLast = [...prevBy.entries()].filter(([id]) => id === null || !known.has(id)).reduce((s, [, v]) => s + v, 0);
  const incomeCategories = cats.filter((c) => c.kind === 'income').map((c) => ({ id: c.id, name: c.name, key: c.key, emoji: c.emoji, total: incomeBy.get(c.id) ?? 0 }));
  const budgeted = categories.reduce((s, c) => s + (c.limit ?? 0), 0);

  const isCurrent = today.slice(0, 7) === month;
  const isPast = month < today.slice(0, 7);
  const dim = daysInMonth(month);
  const dayOfMonth = isCurrent ? Number(today.slice(8)) : isPast ? dim : 0;
  const daysLeft = isCurrent ? dim - dayOfMonth + 1 : 0;

  const paidByBill = new Map<string, { entryId: string; amount: number; on: string }>();
  for (const p of paidBills) if (p.billId) paidByBill.set(p.billId, { entryId: p.id, amount: p.amount, on: p.occurredOn });
  const billRows = bills.map((b) => {
    const due = dueDate(month, b.dueDay);
    const paid = paidByBill.get(b.id) ?? null;
    const inDays = dayDiff(due, today);
    return {
      id: b.id,
      name: b.name,
      amount: b.amount,
      dueDay: b.dueDay,
      dueDate: due,
      categoryId: b.categoryId,
      paid: !!paid,
      paidAmount: paid?.amount ?? null,
      paidOn: paid?.on ?? null,
      entryId: paid?.entryId ?? null,
      overdue: !paid && (isPast || (isCurrent && inDays < 0)),
      dueInDays: !paid && isCurrent ? inDays : null,
    };
  });
  const billsUnpaid = billRows.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  // What can still be spent per day: what is left, less bills not yet paid, over the days left (today included).
  const free = left - (isCurrent ? billsUnpaid : 0);
  const safePerDay = isCurrent ? Math.max(0, Math.floor(free / daysLeft)) : null;

  const days = Array.from({ length: dim }, (_, i) => {
    const date = `${month}-${pad2(i + 1)}`;
    return { date, spent: n(daily.find((d) => d.day === date)?.total) };
  });

  // ------------------------------------------------------------ advice
  const insights: Insight[] = [];
  if (spent > 0 && income === 0 && !isPast) insights.push({ code: 'no_income', tone: 'info', params: {} });
  if (income > 0 && spent + savedNet > income) insights.push({ code: 'over_income', tone: 'bad', params: { amount: spent + savedNet - income } });
  for (const b of billRows.filter((x) => x.overdue)) insights.push({ code: 'bill_overdue', tone: 'bad', params: { name: b.name, amount: b.amount } });
  for (const c of categories) {
    if (c.limit === null || c.limit <= 0) continue;
    if (c.spent > c.limit) insights.push({ code: 'over_limit', tone: 'bad', params: { name: c.name, nameKey: c.key ?? '', amount: c.spent - c.limit } });
    else if (c.spent >= c.limit * 0.8) insights.push({ code: 'near_limit', tone: 'warn', params: { name: c.name, nameKey: c.key ?? '', amount: c.limit - c.spent } });
  }
  const dueSoon = billRows.filter((b) => b.dueInDays !== null && b.dueInDays >= 0 && b.dueInDays <= 7);
  if (dueSoon.length) insights.push({ code: 'bills_soon', tone: 'warn', params: { count: dueSoon.length, amount: dueSoon.reduce((s, b) => s + b.amount, 0) } });
  // At this pace the month's spending would pass the month's income.
  if (isCurrent && dayOfMonth >= 5 && dayOfMonth < dim && income > 0 && spent <= income) {
    const projected = Math.round((spent / dayOfMonth) * dim);
    if (projected > income) insights.push({ code: 'pace', tone: 'warn', params: { amount: projected } });
  }
  // Spending that grew most against last month (only notable amounts).
  const grew = categories
    .filter((c) => c.lastMonth > 0 && c.spent > c.lastMonth * 1.2 && c.spent - c.lastMonth >= 50_00)
    .sort((a, b) => b.spent - b.lastMonth - (a.spent - a.lastMonth))[0];
  if (grew) insights.push({ code: 'more_than_last', tone: 'warn', params: { name: grew.name, nameKey: grew.key ?? '', amount: grew.spent - grew.lastMonth } });
  const top = [...categories, { name: '', key: null, spent: otherSpent }].sort((a, b) => b.spent - a.spent)[0];
  if (spent > 0 && top && top.spent > 0 && top.name) insights.push({ code: 'top', tone: 'info', params: { name: top.name, nameKey: top.key ?? '', percent: Math.round((top.spent * 100) / spent) } });
  if (savedNet > 0) insights.push({ code: 'saved', tone: 'good', params: { amount: savedNet } });
  if (budgeted === 0 && categories.length) insights.push({ code: 'set_limits', tone: 'info', params: {} });
  if (income > 0 && budgeted > income) insights.push({ code: 'budget_over_income', tone: 'warn', params: { amount: budgeted - income } });
  if (!insights.some((i) => i.tone === 'bad' || i.tone === 'warn') && income > 0 && spent > 0) insights.push({ code: 'on_track', tone: 'good', params: {} });

  return {
    month,
    wallet,
    today,
    currentMonth: today.slice(0, 7),
    isCurrent,
    daysInMonth: dim,
    daysLeft,
    totals: { income, spent, saved: savedNet, left, budgeted, billsUnpaid },
    previous: { income: prevIncome, spent: prevSpent },
    safePerDay,
    categories,
    other: { spent: otherSpent, lastMonth: otherLast },
    incomeCategories,
    bills: billRows,
    paidWith: PAID_WITH.map((p) => ({ paidWith: p, total: n(paidWith.find((r) => r.paidWith === p)?.total) })).filter((r) => r.total > 0),
    days,
    insights,
  };
}

/** How many months of spending an emergency fund is usually meant to cover. */
export const EMERGENCY_MONTHS = 3;

/**
 * What the person usually spends in a month, for the emergency fund: the average of the last 3 full months
 * that have spending; with none yet, this month's spending or what they planned (their monthly limits).
 */
export async function budgetMonthlySpend(db: Executor, businessId: string, today: string) {
  const month = today.slice(0, 7);
  const first = addMonths(month, -3);
  const m = sql<string>`substr(${budgetEntries.occurredOn}, 1, 7)`;
  const [rows, [planned]] = await Promise.all([
    db
      .select({ month: m, total: sql<string>`sum(${budgetEntries.amount})::text` })
      .from(budgetEntries)
      .where(and(eq(budgetEntries.businessId, businessId), eq(budgetEntries.kind, 'expense'), isNull(budgetEntries.deletedAt), eq(budgetEntries.wallet, 'main'), gte(budgetEntries.occurredOn, monthRange(first).from), lte(budgetEntries.occurredOn, monthRange(month).to)))
      .groupBy(m),
    db
      .select({ total: sql<string>`coalesce(sum(${budgetCategories.monthlyLimit}),0)::text` })
      .from(budgetCategories)
      .where(and(eq(budgetCategories.businessId, businessId), eq(budgetCategories.kind, 'expense'), isNull(budgetCategories.deletedAt), eq(budgetCategories.wallet, 'main'))),
  ]);
  const past = rows.filter((r) => r.month !== month && n(r.total) > 0);
  if (past.length) return Math.round(past.reduce((s, r) => s + n(r.total), 0) / past.length);
  return Math.max(n(rows.find((r) => r.month === month)?.total), n(planned?.total));
}

/** Every goal with what is saved, what is still needed and, with a date, how much to save each month. The emergency fund comes first. */
export async function budgetGoalList(db: Executor, businessId: string, today: string, monthlySpend = 0) {
  const month = today.slice(0, 7);
  const { from, to } = monthRange(month);
  const goals = await db
    .select()
    .from(budgetGoals)
    .where(and(eq(budgetGoals.businessId, businessId), isNull(budgetGoals.deletedAt)))
    .orderBy(sql`${budgetGoals.kind} = 'savings' desc`, sql`${budgetGoals.kind} = 'emergency' desc`, asc(budgetGoals.createdAt));
  if (!goals.length) return [];
  const sums = await db
    .select({
      goalId: budgetGoalMoves.goalId,
      saved: sql<string>`sum(${budgetGoalMoves.amount})::text`,
      thisMonth: sql<string>`coalesce(sum(${budgetGoalMoves.amount}) filter (where ${budgetGoalMoves.occurredOn} between ${from} and ${to}),0)::text`,
    })
    .from(budgetGoalMoves)
    .where(
      and(
        eq(budgetGoalMoves.businessId, businessId),
        inArray(
          budgetGoalMoves.goalId,
          goals.map((g) => g.id),
        ),
      ),
    )
    .groupBy(budgetGoalMoves.goalId);
  return goals.map((g) => {
    const s = sums.find((x) => x.goalId === g.id);
    const saved = n(s?.saved);
    const thisMonth = n(s?.thisMonth);
    // "My savings" has no target: just what is in it.
    const target = g.target ?? 0;
    const remaining = g.target === null ? 0 : Math.max(0, target - saved);
    const monthsLeft = g.targetDate ? monthsUntil(today, g.targetDate) : null;
    // Saving needed each month from now on (this month included, less what is already in this month).
    const perMonth = remaining > 0 && monthsLeft !== null && monthsLeft > 0 ? Math.ceil((remaining + thisMonth) / monthsLeft) : null;
    return {
      id: g.id,
      kind: g.kind as 'goal' | 'emergency' | 'savings',
      wallet: g.wallet as BudgetWallet,
      name: g.name,
      emoji: g.emoji,
      target: g.target,
      targetDate: g.targetDate,
      saved,
      remaining,
      percent: g.target === null ? null : Math.min(100, Math.floor((saved * 100) / target)),
      done: g.target !== null && saved >= target,
      thisMonth,
      monthsLeft,
      perMonth,
      late: !!g.targetDate && g.targetDate < today && saved < target,
      onTrack: perMonth === null ? null : thisMonth >= perMonth,
      /** Emergency fund: how many months of usual spending it would pay for (one decimal). */
      monthsCovered: g.kind === 'emergency' && monthlySpend > 0 ? Math.floor((saved * 10) / monthlySpend) / 10 : null,
      createdAt: g.createdAt,
    };
  });
}

export async function budgetRoutes(app: FastifyInstance) {
  const { db, storage } = app.deps;
  const today = (ctx: Ctx) => businessToday(ctx.access.business.timezone);

  const loadCategory = async (ctx: Ctx, id: string, kind: BudgetKind, wallet: BudgetWallet = 'main') => {
    const [c] = await db.select().from(budgetCategories).where(own(budgetCategories, ctx, id));
    if (!c || c.kind !== kind || c.wallet !== wallet) throw new AppError('validation_failed', 'Unknown category', { fields: { categoryId: { code: 'invalid_option' } } });
    return c;
  };
  /** Dollars can be used only after the person turned them on ("Rf and $"). */
  const checkWallet = (ctx: Ctx, wallet: BudgetWallet) => {
    if (wallet === 'usd' && !ctx.access.business.budgetUsdWallet) throw new AppError('validation_failed', 'Dollars are not turned on', { fields: { wallet: { code: 'invalid_option' } } });
  };
  const nameTaken = (e: unknown): never => {
    const code = (e as { code?: string })?.code ?? (e as { cause?: { code?: string } })?.cause?.code;
    if (code === '23505') throw new AppError('validation_failed', 'Name already used', { fields: { name: { code: 'duplicate' } } });
    throw e;
  };

  // ---------------------------------------------------------------- overview
  app.get('/budget/overview', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const q = parse(budgetWalletQuerySchema.extend({ month: monthSchema.optional() }), req.query);
    checkWallet(ctx, q.wallet);
    const t = today(ctx);
    const [hasCategories] = await db.select({ n: count() }).from(budgetCategories).where(and(eq(budgetCategories.businessId, ctx.businessId), eq(budgetCategories.wallet, 'main')));
    const overview = await budgetOverview(db, ctx.businessId, q.month ?? t.slice(0, 7), t, q.wallet);
    return { ...overview, setUp: n(hasCategories?.n) > 0, currency: q.wallet === 'usd' ? 'USD' : ctx.access.business.currency, usdWallet: ctx.access.business.budgetUsdWallet };
  });

  /** Money in, money out and money saved for the `count` months ending with `to` (empty months included). */
  app.get('/budget/months', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const q = parse(z.object({ to: monthSchema.optional(), count: z.coerce.number().int().min(1).max(36).default(12) }), req.query);
    const to = q.to ?? today(ctx).slice(0, 7);
    const first = addMonths(to, -(q.count - 1));
    const m = sql<string>`substr(${budgetEntries.occurredOn}, 1, 7)`;
    const gm = sql<string>`substr(${budgetGoalMoves.occurredOn}, 1, 7)`;
    const [rows, moves] = await Promise.all([
      db
        .select({ month: m, kind: budgetEntries.kind, total: sql<string>`sum(${budgetEntries.amount})::text` })
        .from(budgetEntries)
        .where(and(eq(budgetEntries.businessId, ctx.businessId), isNull(budgetEntries.deletedAt), eq(budgetEntries.wallet, 'main'), gte(budgetEntries.occurredOn, monthRange(first).from), lte(budgetEntries.occurredOn, monthRange(to).to)))
        .groupBy(m, budgetEntries.kind),
      db
        .select({ month: gm, total: sql<string>`sum(${budgetGoalMoves.amount})::text` })
        .from(budgetGoalMoves)
        .innerJoin(budgetGoals, and(eq(budgetGoals.id, budgetGoalMoves.goalId), isNull(budgetGoals.deletedAt), eq(budgetGoals.wallet, 'main')))
        .where(and(eq(budgetGoalMoves.businessId, ctx.businessId), gte(budgetGoalMoves.occurredOn, monthRange(first).from), lte(budgetGoalMoves.occurredOn, monthRange(to).to)))
        .groupBy(gm),
    ]);
    const items = Array.from({ length: q.count }, (_, i) => {
      const month = addMonths(first, i);
      const income = rows.filter((r) => r.month === month && r.kind === 'income').reduce((s, r) => s + n(r.total), 0);
      const spent = rows.filter((r) => r.month === month && r.kind === 'expense').reduce((s, r) => s + n(r.total), 0);
      const saved = n(moves.find((r) => r.month === month)?.total);
      return { month, income, spent, saved, left: income - spent - saved };
    });
    return { items };
  });

  /** One month on paper: the overview, every record, the goals, and who it is for. */
  app.get('/budget/report', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const q = parse(z.object({ month: monthSchema.optional() }), req.query);
    const t = today(ctx);
    const month = q.month ?? t.slice(0, 7);
    const { from, to } = monthRange(month);
    const [overview, goals, entries] = await Promise.all([
      budgetOverview(db, ctx.businessId, month, t),
      budgetGoalList(db, ctx.businessId, t).then((gs) => gs.filter((g) => g.wallet === 'main')),
      db
        .select({ e: budgetEntries, categoryName: budgetCategories.name, categoryKey: budgetCategories.key, categoryEmoji: budgetCategories.emoji })
        .from(budgetEntries)
        .leftJoin(budgetCategories, and(eq(budgetCategories.id, budgetEntries.categoryId), eq(budgetCategories.businessId, budgetEntries.businessId)))
        .where(and(eq(budgetEntries.businessId, ctx.businessId), isNull(budgetEntries.deletedAt), eq(budgetEntries.wallet, 'main'), gte(budgetEntries.occurredOn, from), lte(budgetEntries.occurredOn, to)))
        .orderBy(asc(budgetEntries.occurredOn), asc(budgetEntries.createdAt))
        .limit(2000),
    ]);
    return {
      ...overview,
      currency: ctx.access.business.currency,
      person: { name: ctx.user.name, account: ctx.access.business.name },
      goals,
      entries: entries.map((r) => entryOut(r)),
    };
  });

  // ---------------------------------------------------------------- set-up
  /**
   * First time: the categories the person picked (names come in their language from the app), with limits.
   * Only for an account that has never had categories.
   */
  app.post('/budget/setup', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const body = parse(z.object({ categories: z.array(budgetSetupCategorySchema).min(1).max(40) }), req.body);
    const [had] = await db.select({ n: count() }).from(budgetCategories).where(and(eq(budgetCategories.businessId, ctx.businessId), eq(budgetCategories.wallet, 'main')));
    if (n(had?.n) > 0) return { ok: true, created: 0 };
    const seen = new Set<string>();
    const values = body.categories
      .filter((c) => {
        const k = `${c.kind}|${c.name.toLowerCase()}`;
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .map((c, i) => ({ businessId: ctx.businessId, kind: c.kind, name: c.name, key: c.key ?? null, emoji: c.emoji, monthlyLimit: c.kind === 'expense' ? c.monthlyLimit : null, sortOrder: i }));
    await db.insert(budgetCategories).values(values).onConflictDoNothing();
    await audit(db, { ...actor(ctx), action: 'budget.set_up', entityType: 'business', entityId: ctx.businessId, metadata: { categories: values.length }, req });
    return { ok: true, created: values.length };
  });

  // ---------------------------------------------------------------- categories
  app.get('/budget/categories', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const rows = await db
      .select()
      .from(budgetCategories)
      .where(and(eq(budgetCategories.businessId, ctx.businessId), isNull(budgetCategories.deletedAt)))
      .orderBy(asc(budgetCategories.kind), asc(budgetCategories.sortOrder), asc(budgetCategories.name));
    return { items: rows.map((c) => ({ id: c.id, kind: c.kind, wallet: c.wallet as BudgetWallet, name: c.name, key: c.key, emoji: c.emoji, monthlyLimit: c.monthlyLimit })) };
  });

  app.post('/budget/categories', { preHandler: requirePermission('budget.manage') }, async (req, reply) => {
    const ctx = bizCtx(req);
    const body = parse(budgetCategorySchema, req.body);
    checkWallet(ctx, body.wallet);
    const [c] = await db
      .insert(budgetCategories)
      .values({ businessId: ctx.businessId, kind: body.kind, wallet: body.wallet, name: body.name, emoji: body.emoji, monthlyLimit: body.kind === 'expense' ? body.monthlyLimit : null, sortOrder: 100 })
      .returning()
      .catch(nameTaken);
    reply.status(201);
    return c;
  });

  app.patch('/budget/categories/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const raw = (req.body ?? {}) as Record<string, unknown>;
    const body = parse(budgetCategoryUpdateSchema, raw);
    const [cur] = await db.select().from(budgetCategories).where(own(budgetCategories, ctx, idParam(req)));
    if (!cur) throw notFound();
    const set: Partial<typeof budgetCategories.$inferInsert> = { updatedAt: new Date() };
    // A renamed set-up category keeps the person's own name from then on.
    if (body.name !== undefined && body.name !== cur.name) {
      set.name = body.name;
      set.key = null;
    }
    if ('emoji' in raw && body.emoji !== undefined) set.emoji = body.emoji;
    // The limit is changed only when sent (empty or null removes it); income has none.
    if ('monthlyLimit' in raw) set.monthlyLimit = cur.kind === 'expense' ? (body.monthlyLimit ?? null) : null;
    const [c] = await db.update(budgetCategories).set(set).where(eq(budgetCategories.id, cur.id)).returning().catch(nameTaken);
    return c;
  });

  /** Removing a category keeps its records (they count as "Other" from then on). */
  app.delete('/budget/categories/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const [c] = await db.update(budgetCategories).set({ deletedAt: new Date() }).where(own(budgetCategories, ctx, idParam(req))).returning({ id: budgetCategories.id });
    if (!c) throw notFound();
    return { ok: true };
  });

  // ---------------------------------------------------------------- income and spending
  const entrySelect = () =>
    db
      .select({ e: budgetEntries, categoryName: budgetCategories.name, categoryKey: budgetCategories.key, categoryEmoji: budgetCategories.emoji })
      .from(budgetEntries)
      .leftJoin(budgetCategories, and(eq(budgetCategories.id, budgetEntries.categoryId), eq(budgetCategories.businessId, budgetEntries.businessId)));
  const listWhere = (ctx: Ctx, q: z.infer<typeof budgetListQuerySchema>): SQL | undefined => {
    const range = q.month ? monthRange(q.month) : null;
    return and(
      eq(budgetEntries.businessId, ctx.businessId),
      isNull(budgetEntries.deletedAt),
      eq(budgetEntries.wallet, q.wallet),
      range ? gte(budgetEntries.occurredOn, range.from) : undefined,
      range ? lte(budgetEntries.occurredOn, range.to) : undefined,
      q.day ? eq(budgetEntries.occurredOn, q.day) : undefined,
      q.kind ? eq(budgetEntries.kind, q.kind) : undefined,
      q.categoryId ? eq(budgetEntries.categoryId, q.categoryId) : undefined,
      q.q ? or(ilike(budgetEntries.note, `%${q.q}%`), ilike(budgetCategories.name, `%${q.q}%`)) : undefined,
    );
  };

  app.get('/budget/entries', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const q = parse(budgetListQuerySchema, req.query);
    const where = listWhere(ctx, q);
    const [items, [total]] = await Promise.all([
      entrySelect()
        .where(where)
        .orderBy(desc(budgetEntries.occurredOn), desc(budgetEntries.createdAt))
        .limit(q.pageSize)
        .offset((q.page - 1) * q.pageSize),
      db
        .select({ n: count() })
        .from(budgetEntries)
        .leftJoin(budgetCategories, and(eq(budgetCategories.id, budgetEntries.categoryId), eq(budgetCategories.businessId, budgetEntries.businessId)))
        .where(where),
    ]);
    return { items: items.map(entryOut), page: q.page, pageSize: q.pageSize, total: n(total?.n) };
  });

  app.post('/budget/entries', { preHandler: requirePermission('budget.manage') }, async (req, reply) => {
    const ctx = bizCtx(req);
    const body = parse(budgetEntrySchema.extend({ id: z.uuid().optional() }), req.body);
    // A record written offline comes with the id the phone gave it: sending it again (after a lost answer)
    // returns the same record instead of a second one.
    if (body.id) {
      const [had] = await db.select().from(budgetEntries).where(eq(budgetEntries.id, body.id));
      if (had) {
        if (had.businessId !== ctx.businessId) throw new AppError('conflict', 'Record id already used', {}, 409);
        reply.status(200);
        return had;
      }
    }
    checkWallet(ctx, body.wallet);
    const cat = body.categoryId ? await loadCategory(ctx, body.categoryId, body.kind, body.wallet) : null;
    // Salary in: this month's loan repayments are cut from it (when the person turned that on).
    const cut = body.kind === 'income' && body.wallet === 'main' && ctx.access.business.budgetSalaryLoans && (body.cutLoans ?? cat?.key === 'salary');
    const res = await db.transaction(async (tx) => {
      const [e] = await tx
        .insert(budgetEntries)
        .values({ ...(body.id ? { id: body.id } : {}), businessId: ctx.businessId, kind: body.kind, wallet: body.wallet, amount: body.amount, occurredOn: body.occurredOn, categoryId: body.categoryId, note: body.note, paidWith: body.paidWith, createdBy: ctx.user.id })
        .returning();
      const loanCuts = cut ? await cutSalaryLoans(tx, ctx, e!) : [];
      return { ...e!, loanCuts };
    });
    if (res.loanCuts.length) await audit(db, { ...actor(ctx), action: 'budget.salary_loans_cut', entityType: 'budget_entry', entityId: res.id, metadata: { loans: res.loanCuts.length, total: res.loanCuts.reduce((a, c) => a + c.amount, 0) }, req });
    // A spending limit passed (or nearly): told at once.
    if (body.kind === 'expense' && body.wallet === 'main') await notifyBudgetLimitsNow(app.deps, ctx.businessId).catch((err) => req.log.warn({ err }, 'limit notification failed'));
    reply.status(201);
    return res;
  });

  app.put('/budget/entries/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const body = parse(budgetEntrySchema, req.body);
    checkWallet(ctx, body.wallet);
    if (body.categoryId) await loadCategory(ctx, body.categoryId, body.kind, body.wallet);
    const [e] = await db
      .update(budgetEntries)
      .set({ kind: body.kind, wallet: body.wallet, amount: body.amount, occurredOn: body.occurredOn, categoryId: body.categoryId, note: body.note, paidWith: body.paidWith, updatedAt: new Date() })
      .where(own(budgetEntries, ctx, idParam(req)))
      .returning();
    if (!e) throw notFound();
    return e;
  });

  app.delete('/budget/entries/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const now = new Date();
    const [e] = await db.update(budgetEntries).set({ deletedAt: now }).where(own(budgetEntries, ctx, idParam(req))).returning({ id: budgetEntries.id });
    if (!e) throw notFound();
    // A deleted salary takes its loan repayments with it (they are owed again).
    await db
      .update(budgetEntries)
      .set({ deletedAt: now })
      .where(and(eq(budgetEntries.businessId, ctx.businessId), eq(budgetEntries.fromEntryId, e.id), isNull(budgetEntries.deletedAt)));
    return { ok: true };
  });

  // ---------------------------------------------------------------- reminders (phone notifications)
  /** The person's reminder settings, the key browsers need to subscribe, and how many phones get them. */
  app.get('/budget/notify', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const [b] = await db.select({ notify: businesses.budgetNotify }).from(businesses).where(eq(businesses.id, ctx.businessId));
    const [subs, devices] = await Promise.all([
      db.select({ n: count() }).from(pushSubscriptions).where(eq(pushSubscriptions.userId, ctx.user.id)),
      db.select({ n: count() }).from(deviceAlertKeys).where(and(eq(deviceAlertKeys.userId, ctx.user.id), isNull(deviceAlertKeys.revokedAt))),
    ]);
    return { prefs: budgetNotifyPrefs(b?.notify), vapidPublicKey: (await vapidKeys(db, app.deps.config)).publicKey, phones: n(subs[0]?.n) + n(devices[0]?.n) };
  });

  app.put('/budget/notify', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const prefs = parse(budgetNotifySchema, req.body);
    await db.update(businesses).set({ budgetNotify: prefs, updatedAt: new Date() }).where(eq(businesses.id, ctx.businessId));
    return { prefs };
  });

  /** This browser or home-screen app may show notifications. */
  app.post('/budget/notify/push', { preHandler: requirePermission('budget.view') }, async (req, reply) => {
    const ctx = bizCtx(req);
    const sub = parse(pushSubscriptionSchema, req.body);
    await db
      .insert(pushSubscriptions)
      .values({ businessId: ctx.businessId, userId: ctx.user.id, endpoint: sub.endpoint, p256dh: sub.keys.p256dh, auth: sub.keys.auth, userAgent: String(req.headers['user-agent'] ?? '').slice(0, 300) })
      .onConflictDoUpdate({ target: pushSubscriptions.endpoint, set: { businessId: ctx.businessId, userId: ctx.user.id, p256dh: sub.keys.p256dh, auth: sub.keys.auth } });
    reply.status(201);
    return { ok: true };
  });

  app.delete('/budget/notify/push', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const { endpoint } = parse(z.object({ endpoint: z.string().url().max(1000) }), req.body);
    await db.delete(pushSubscriptions).where(and(eq(pushSubscriptions.userId, ctx.user.id), eq(pushSubscriptions.endpoint, endpoint)));
    return { ok: true };
  });

  /** The Android app: a read-only key it uses to ask for new reminders while closed. */
  app.post('/budget/notify/device', { preHandler: requirePermission('budget.view') }, async (req, reply) => {
    const ctx = bizCtx(req);
    reply.status(201);
    return { key: await createDeviceKey(db, ctx.businessId, ctx.user.id) };
  });

  app.post('/budget/notify/test', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    return { ok: await sendTestNotification(app.deps, ctx.businessId) };
  });

  // ---------------------------------------------------------------- loan repayment from salary
  /** What each loan still owes: the amount due less the repayments written for it. */
  const salaryLoansOf = async (exec: Executor, businessId: string) => {
    const loans = await exec
      .select()
      .from(budgetSalaryLoans)
      .where(and(eq(budgetSalaryLoans.businessId, businessId), isNull(budgetSalaryLoans.deletedAt)))
      .orderBy(asc(budgetSalaryLoans.createdAt));
    const paid = loans.length
      ? await exec
          .select({ id: budgetEntries.salaryLoanId, sum: sql<string>`coalesce(sum(${budgetEntries.amount}),0)`, last: sql<string | null>`max(${budgetEntries.occurredOn})` })
          .from(budgetEntries)
          .where(and(eq(budgetEntries.businessId, businessId), isNull(budgetEntries.deletedAt), isNotNull(budgetEntries.salaryLoanId)))
          .groupBy(budgetEntries.salaryLoanId)
      : [];
    const byLoan = new Map(paid.map((p) => [p.id, p]));
    return loans.map((l) => {
      const p = byLoan.get(l.id);
      const paidSum = n(p?.sum);
      const remaining = Math.max(0, l.amountDue - paidSum);
      return {
        id: l.id,
        name: l.name,
        amountDue: l.amountDue,
        monthlyAmount: l.monthlyAmount,
        isActive: l.isActive,
        paid: paidSum,
        remaining,
        monthsLeft: remaining > 0 ? Math.ceil(remaining / l.monthlyAmount) : 0,
        lastCutOn: p?.last ?? null,
      };
    });
  };

  /** Write this month's repayments for a salary record: once a month per loan, never more than is owed. */
  async function cutSalaryLoans(tx: Executor, ctx: Ctx, income: typeof budgetEntries.$inferSelect) {
    const month = income.occurredOn.slice(0, 7);
    const range = monthRange(month);
    const loans = (await salaryLoansOf(tx, ctx.businessId)).filter((l) => l.isActive && l.remaining > 0);
    if (!loans.length) return [];
    const done = await tx
      .select({ id: budgetEntries.salaryLoanId })
      .from(budgetEntries)
      .where(and(eq(budgetEntries.businessId, ctx.businessId), isNull(budgetEntries.deletedAt), isNotNull(budgetEntries.salaryLoanId), gte(budgetEntries.occurredOn, range.from), lte(budgetEntries.occurredOn, range.to)));
    const doneIds = new Set(done.map((d) => d.id));
    const due = loans.filter((l) => !doneIds.has(l.id));
    if (!due.length) return [];
    const categoryId = await loansCategory(tx, ctx.businessId);
    const cuts: { loanId: string; name: string; amount: number; remaining: number }[] = [];
    for (const l of due) {
      const amount = Math.min(l.monthlyAmount, l.remaining);
      await tx.insert(budgetEntries).values({ businessId: ctx.businessId, kind: 'expense', wallet: 'main', amount, occurredOn: income.occurredOn, categoryId, note: l.name, paidWith: 'transfer', salaryLoanId: l.id, fromEntryId: income.id, createdBy: ctx.user.id });
      cuts.push({ loanId: l.id, name: l.name, amount, remaining: l.remaining - amount });
    }
    return cuts;
  }

  /** The "Loans & card payments" spending category (made if the person removed it). */
  async function loansCategory(tx: Executor, businessId: string) {
    const find = () =>
      tx
        .select({ id: budgetCategories.id })
        .from(budgetCategories)
        .where(and(eq(budgetCategories.businessId, businessId), eq(budgetCategories.kind, 'expense'), eq(budgetCategories.wallet, 'main'), eq(budgetCategories.key, 'loans'), isNull(budgetCategories.deletedAt)))
        .limit(1);
    const [had] = await find();
    if (had) return had.id;
    const [made] = await tx
      .insert(budgetCategories)
      .values({ businessId, kind: 'expense', wallet: 'main', name: 'Loans & card payments', key: 'loans', emoji: '💳', sortOrder: 90 })
      .onConflictDoNothing()
      .returning({ id: budgetCategories.id });
    if (made) return made.id;
    // A category with that name already exists (made by the person): use it.
    const [same] = await tx
      .select({ id: budgetCategories.id })
      .from(budgetCategories)
      .where(and(eq(budgetCategories.businessId, businessId), eq(budgetCategories.kind, 'expense'), eq(budgetCategories.wallet, 'main'), sql`lower(${budgetCategories.name}) = 'loans & card payments'`, isNull(budgetCategories.deletedAt)));
    return same?.id ?? null;
  }

  app.get('/budget/salary-loans', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const items = await salaryLoansOf(db, ctx.businessId);
    return { on: ctx.access.business.budgetSalaryLoans, items, monthlyTotal: items.filter((l) => l.isActive && l.remaining > 0).reduce((a, l) => a + Math.min(l.monthlyAmount, l.remaining), 0) };
  });

  /** The person's own setting: cut loan repayments from the salary, or stop (loans are kept). */
  app.post('/budget/salary-loans/switch', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const body = parse(budgetSalaryLoansSwitchSchema, req.body);
    await db.update(businesses).set({ budgetSalaryLoans: body.on, updatedAt: new Date() }).where(eq(businesses.id, ctx.businessId));
    await audit(db, { ...actor(ctx), action: body.on ? 'budget.salary_loans_on' : 'budget.salary_loans_off', entityType: 'business', entityId: ctx.businessId, req });
    return { on: body.on };
  });

  app.post('/budget/salary-loans', { preHandler: requirePermission('budget.manage') }, async (req, reply) => {
    const ctx = bizCtx(req);
    const body = parse(budgetSalaryLoanSchema, req.body);
    const [l] = await db.insert(budgetSalaryLoans).values({ businessId: ctx.businessId, name: body.name, amountDue: body.owed, monthlyAmount: body.monthly, isActive: body.isActive }).returning({ id: budgetSalaryLoans.id });
    await audit(db, { ...actor(ctx), action: 'budget.salary_loan_added', entityType: 'budget_salary_loan', entityId: l!.id, req });
    reply.status(201);
    return (await salaryLoansOf(db, ctx.businessId)).find((x) => x.id === l!.id);
  });

  /** "Still owed" is what is owed now: repayments already written stay counted. */
  app.put('/budget/salary-loans/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const body = parse(budgetSalaryLoanSchema, req.body);
    const cur = (await salaryLoansOf(db, ctx.businessId)).find((x) => x.id === idParam(req));
    if (!cur) throw notFound();
    await db
      .update(budgetSalaryLoans)
      .set({ name: body.name, amountDue: body.owed + cur.paid, monthlyAmount: body.monthly, isActive: body.isActive, updatedAt: new Date() })
      .where(own(budgetSalaryLoans, ctx, cur.id));
    return (await salaryLoansOf(db, ctx.businessId)).find((x) => x.id === cur.id);
  });

  /** Removing a loan keeps the repayments already written (they were really paid). */
  app.delete('/budget/salary-loans/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const [l] = await db.update(budgetSalaryLoans).set({ deletedAt: new Date() }).where(own(budgetSalaryLoans, ctx, idParam(req))).returning({ id: budgetSalaryLoans.id });
    if (!l) throw notFound();
    return { ok: true };
  });

  // A slip or receipt photo (or PDF) on a record: optional, for people who like to keep them.
  app.post('/budget/entries/:id/attachment', { preHandler: requirePermission('budget.manage'), bodyLimit: 5_242_880 }, async (req) => {
    const ctx = bizCtx(req);
    const id = idParam(req);
    const [e] = await db.select({ attachmentPath: budgetEntries.attachmentPath }).from(budgetEntries).where(own(budgetEntries, ctx, id));
    if (!e) throw notFound();
    if (!Buffer.isBuffer(req.body) || !req.body.length) throw new AppError('validation_failed', 'File required', { fields: { file: { code: 'invalid_image' } } });
    const saved = await storage.saveBusinessDocument(ctx.businessId, `budget-${id}`, req.body);
    await db.update(budgetEntries).set({ attachmentPath: saved.rel, updatedAt: new Date() }).where(own(budgetEntries, ctx, id));
    if (e.attachmentPath) await storage.remove(e.attachmentPath).catch(() => undefined);
    return { ok: true };
  });

  app.get('/budget/entries/:id/attachment', { preHandler: requirePermission('budget.view') }, async (req, reply) => {
    const ctx = bizCtx(req);
    const [e] = await db.select({ attachmentPath: budgetEntries.attachmentPath }).from(budgetEntries).where(own(budgetEntries, ctx, idParam(req)));
    if (!e?.attachmentPath) throw notFound();
    reply.header('content-type', contentTypeFor(e.attachmentPath)).header('content-disposition', 'inline').header('x-content-type-options', 'nosniff').header('cache-control', 'private, no-store');
    return reply.send(await storage.read(e.attachmentPath));
  });

  app.delete('/budget/entries/:id/attachment', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const id = idParam(req);
    const [e] = await db.select({ attachmentPath: budgetEntries.attachmentPath }).from(budgetEntries).where(own(budgetEntries, ctx, id));
    if (!e) throw notFound();
    if (e.attachmentPath) {
      await db.update(budgetEntries).set({ attachmentPath: null, updatedAt: new Date() }).where(own(budgetEntries, ctx, id));
      await storage.remove(e.attachmentPath).catch(() => undefined);
    }
    return { ok: true };
  });

  // ---------------------------------------------------------------- bills
  const checkBillCategory = async (ctx: Ctx, categoryId: string | null) => {
    if (categoryId) await loadCategory(ctx, categoryId, 'expense');
  };

  app.get('/budget/bills', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const rows = await db
      .select()
      .from(budgetBills)
      .where(and(eq(budgetBills.businessId, ctx.businessId), isNull(budgetBills.deletedAt)))
      .orderBy(asc(budgetBills.dueDay), asc(budgetBills.name));
    return { items: rows.map((b) => ({ id: b.id, name: b.name, amount: b.amount, dueDay: b.dueDay, categoryId: b.categoryId, isActive: b.isActive })) };
  });

  app.post('/budget/bills', { preHandler: requirePermission('budget.manage') }, async (req, reply) => {
    const ctx = bizCtx(req);
    const body = parse(budgetBillSchema, req.body);
    await checkBillCategory(ctx, body.categoryId);
    const [b] = await db.insert(budgetBills).values({ businessId: ctx.businessId, ...body }).returning();
    reply.status(201);
    return b;
  });

  app.put('/budget/bills/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const body = parse(budgetBillSchema, req.body);
    await checkBillCategory(ctx, body.categoryId);
    const [b] = await db
      .update(budgetBills)
      .set({ ...body, updatedAt: new Date() })
      .where(own(budgetBills, ctx, idParam(req)))
      .returning();
    if (!b) throw notFound();
    return b;
  });

  app.delete('/budget/bills/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const [b] = await db.update(budgetBills).set({ deletedAt: new Date() }).where(own(budgetBills, ctx, idParam(req))).returning({ id: budgetBills.id });
    if (!b) throw notFound();
    return { ok: true };
  });

  /** Pay a bill for a month: records the spending (in the bill's category), once per month. */
  app.post('/budget/bills/:id/pay', { preHandler: requirePermission('budget.manage') }, async (req, reply) => {
    const ctx = bizCtx(req);
    const body = parse(budgetBillPaySchema, req.body ?? {});
    const [bill] = await db.select().from(budgetBills).where(own(budgetBills, ctx, idParam(req)));
    if (!bill) throw notFound();
    const on = body.occurredOn ?? today(ctx);
    const { from, to } = monthRange(on.slice(0, 7));
    const [already] = await db
      .select({ id: budgetEntries.id })
      .from(budgetEntries)
      .where(and(eq(budgetEntries.businessId, ctx.businessId), eq(budgetEntries.billId, bill.id), isNull(budgetEntries.deletedAt), gte(budgetEntries.occurredOn, from), lte(budgetEntries.occurredOn, to)));
    if (already) throw new AppError('conflict', 'This bill is already paid for this month', {}, 409);
    // A removed category is not used for new records.
    let categoryId = bill.categoryId;
    if (categoryId) {
      const [c] = await db.select({ id: budgetCategories.id }).from(budgetCategories).where(own(budgetCategories, ctx, categoryId));
      if (!c) categoryId = null;
    }
    const [e] = await db
      .insert(budgetEntries)
      .values({ businessId: ctx.businessId, kind: 'expense', amount: body.amount ?? bill.amount, occurredOn: on, categoryId, note: bill.name, paidWith: body.paidWith, billId: bill.id, createdBy: ctx.user.id })
      .returning();
    reply.status(201);
    return e;
  });

  // ---------------------------------------------------------------- goals
  app.get('/budget/goals', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const t = today(ctx);
    const monthlySpend = await budgetMonthlySpend(db, ctx.businessId, t);
    return {
      today: t,
      items: await budgetGoalList(db, ctx.businessId, t, monthlySpend),
      // For starting an emergency fund: a usual month's spending, and the suggested amount (3 months of it).
      emergency: { monthlySpend, months: EMERGENCY_MONTHS, suggested: monthlySpend * EMERGENCY_MONTHS },
    };
  });

  app.post('/budget/goals', { preHandler: requirePermission('budget.manage') }, async (req, reply) => {
    const ctx = bizCtx(req);
    const body = parse(budgetGoalSchema, req.body);
    checkWallet(ctx, body.wallet);
    if (body.kind === 'emergency') body.wallet = 'main';
    if (body.kind === 'emergency') {
      const [had] = await db
        .select({ id: budgetGoals.id })
        .from(budgetGoals)
        .where(and(eq(budgetGoals.businessId, ctx.businessId), eq(budgetGoals.kind, 'emergency'), isNull(budgetGoals.deletedAt)));
      if (had) throw new AppError('conflict', 'There is already an emergency fund', {}, 409);
    }
    const [g] = await db.insert(budgetGoals).values({ businessId: ctx.businessId, ...body }).returning();
    await audit(db, { ...actor(ctx), action: 'budget.goal_added', entityType: 'budget_goal', entityId: g!.id, metadata: { target: body.target, kind: body.kind }, req });
    reply.status(201);
    return g;
  });

  app.put('/budget/goals/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    // A goal stays what it is (a goal or the emergency fund).
    const { kind: _kind, wallet: _wallet, ...body } = parse(budgetGoalSchema, req.body);
    const [g] = await db
      .update(budgetGoals)
      .set({ ...body, updatedAt: new Date() })
      .where(own(budgetGoals, ctx, idParam(req)))
      .returning();
    if (!g) throw notFound();
    return g;
  });

  /** Removing a goal: its savings are no longer counted as put aside. */
  app.delete('/budget/goals/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const [g] = await db.update(budgetGoals).set({ deletedAt: new Date() }).where(own(budgetGoals, ctx, idParam(req))).returning({ id: budgetGoals.id });
    if (!g) throw notFound();
    return { ok: true };
  });

  app.get('/budget/goals/:id/moves', { preHandler: requirePermission('budget.view') }, async (req) => {
    const ctx = bizCtx(req);
    const id = idParam(req);
    const [g] = await db.select({ id: budgetGoals.id }).from(budgetGoals).where(own(budgetGoals, ctx, id));
    if (!g) throw notFound();
    const rows = await db
      .select()
      .from(budgetGoalMoves)
      .where(and(eq(budgetGoalMoves.businessId, ctx.businessId), eq(budgetGoalMoves.goalId, id)))
      .orderBy(desc(budgetGoalMoves.occurredOn), desc(budgetGoalMoves.createdAt))
      .limit(200);
    return { items: rows.map((m) => ({ id: m.id, amount: m.amount, occurredOn: m.occurredOn, note: m.note })) };
  });

  /** Put money into a goal, or take some out (never more than is in it). */
  app.post('/budget/goals/:id/moves', { preHandler: requirePermission('budget.manage') }, async (req, reply) => {
    const ctx = bizCtx(req);
    const id = idParam(req);
    const body = parse(budgetGoalMoveSchema, req.body);
    const [g] = await db.select({ id: budgetGoals.id }).from(budgetGoals).where(own(budgetGoals, ctx, id));
    if (!g) throw notFound();
    if (body.direction === 'take') {
      const [s] = await db
        .select({ saved: sql<string>`coalesce(sum(${budgetGoalMoves.amount}),0)::text` })
        .from(budgetGoalMoves)
        .where(and(eq(budgetGoalMoves.businessId, ctx.businessId), eq(budgetGoalMoves.goalId, id)));
      if (body.amount > n(s?.saved)) throw new AppError('validation_failed', 'More than is saved', { fields: { amount: { code: 'too_big', params: { max: n(s?.saved) / 100 } } } });
    }
    const [m] = await db
      .insert(budgetGoalMoves)
      .values({ businessId: ctx.businessId, goalId: id, amount: body.direction === 'add' ? body.amount : -body.amount, occurredOn: body.occurredOn ?? today(ctx), note: body.note })
      .returning();
    reply.status(201);
    return m;
  });

  /** "My savings": money put aside with no goal, one per money (Rf and $). Made the first time it is used. */
  app.post('/budget/savings/moves', { preHandler: requirePermission('budget.manage') }, async (req, reply) => {
    const ctx = bizCtx(req);
    const body = parse(budgetSavingsMoveSchema, req.body);
    checkWallet(ctx, body.wallet);
    const m = await db.transaction(async (tx) => {
      await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtext(${`budget-savings:${ctx.businessId}:${body.wallet}`}))`);
      const [had] = await tx
        .select({ id: budgetGoals.id })
        .from(budgetGoals)
        .where(and(eq(budgetGoals.businessId, ctx.businessId), eq(budgetGoals.kind, 'savings'), eq(budgetGoals.wallet, body.wallet), isNull(budgetGoals.deletedAt)));
      const goalId =
        had?.id ??
        (await tx
          .insert(budgetGoals)
          .values({ businessId: ctx.businessId, kind: 'savings', wallet: body.wallet, name: body.wallet === 'usd' ? 'Dollar savings' : 'My savings', emoji: body.wallet === 'usd' ? '💵' : '💰', target: null })
          .returning({ id: budgetGoals.id }))[0]!.id;
      if (body.direction === 'take') {
        const [s] = await tx
          .select({ saved: sql<string>`coalesce(sum(${budgetGoalMoves.amount}),0)::text` })
          .from(budgetGoalMoves)
          .where(and(eq(budgetGoalMoves.businessId, ctx.businessId), eq(budgetGoalMoves.goalId, goalId)));
        if (body.amount > n(s?.saved)) throw new AppError('validation_failed', 'More than is saved', { fields: { amount: { code: 'too_big', params: { max: n(s?.saved) / 100 } } } });
      }
      const [row] = await tx
        .insert(budgetGoalMoves)
        .values({ businessId: ctx.businessId, goalId, amount: body.direction === 'add' ? body.amount : -body.amount, occurredOn: body.occurredOn ?? today(ctx), note: body.note })
        .returning();
      return row!;
    });
    reply.status(201);
    return m;
  });

  /** Keep dollars as their own money too ("Rf and $"), or stop. Turning them on adds a few dollar categories. */
  app.post('/budget/wallets', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const body = parse(budgetWalletsSchema, req.body);
    await db.transaction(async (tx) => {
      await tx.update(businesses).set({ budgetUsdWallet: body.usd, updatedAt: new Date() }).where(eq(businesses.id, ctx.businessId));
      if (body.usd) await addDollarCategories(tx, ctx.businessId);
    });
    await audit(db, { ...actor(ctx), action: body.usd ? 'budget.dollars_on' : 'budget.dollars_off', entityType: 'business', entityId: ctx.businessId, req });
    return { usd: body.usd };
  });

  app.delete('/budget/goals/:goalId/moves/:id', { preHandler: requirePermission('budget.manage') }, async (req) => {
    const ctx = bizCtx(req);
    const [m] = await db
      .delete(budgetGoalMoves)
      .where(and(eq(budgetGoalMoves.businessId, ctx.businessId), eq(budgetGoalMoves.goalId, idParam(req, 'goalId')), eq(budgetGoalMoves.id, idParam(req))))
      .returning({ id: budgetGoalMoves.id });
    if (!m) throw notFound();
    return { ok: true };
  });
}

function entryOut(r: { e: typeof budgetEntries.$inferSelect; categoryName: string | null; categoryKey: string | null; categoryEmoji: string | null }) {
  return {
    id: r.e.id,
    kind: r.e.kind,
    wallet: r.e.wallet,
    amount: r.e.amount,
    occurredOn: r.e.occurredOn,
    categoryId: r.e.categoryId,
    categoryName: r.categoryName ?? '',
    categoryKey: r.categoryKey,
    categoryEmoji: r.categoryEmoji ?? '',
    note: r.e.note,
    paidWith: r.e.paidWith,
    billId: r.e.billId,
    hasAttachment: !!r.e.attachmentPath,
    createdAt: r.e.createdAt,
  };
}

/** Starter categories for dollars (made once, the first time dollars are turned on): names show in the person's language. */
export async function addDollarCategories(db: Executor, businessId: string) {
  const [had] = await db.select({ n: count() }).from(budgetCategories).where(and(eq(budgetCategories.businessId, businessId), eq(budgetCategories.wallet, 'usd')));
  if (n(had?.n) > 0) return;
  const starters: { kind: BudgetKind; key: string; name: string; emoji: string }[] = [
    { kind: 'income', key: 'salary', name: 'Salary', emoji: '💼' },
    { kind: 'income', key: 'side_income', name: 'Side income', emoji: '💵' },
    { kind: 'expense', key: 'shopping', name: 'Shopping', emoji: '🛍️' },
    { kind: 'expense', key: 'family', name: 'Family support', emoji: '👪' },
    { kind: 'expense', key: 'fun', name: 'Fun & outings', emoji: '🎉' },
    { kind: 'expense', key: 'other', name: 'Other', emoji: '📦' },
  ];
  await db
    .insert(budgetCategories)
    .values(starters.map((c, i) => ({ businessId, wallet: 'usd', kind: c.kind, key: c.key, name: c.name, emoji: c.emoji, monthlyLimit: null, sortOrder: i })))
    .onConflictDoNothing();
}
