import { z } from 'zod';
import { monthSchema, moneyTextSchema } from './financeSchemas';

/**
 * Gravity Budget: a personal money manager. Money in (income: salary, family, side jobs) and money out
 * (spending), a monthly limit per spending category, monthly bills with a due day, and savings goals.
 * Amounts are exact decimal text from the person, stored as whole laari/cents.
 */
export const BUDGET_KINDS = ['income', 'expense'] as const;
export type BudgetKind = (typeof BUDGET_KINDS)[number];

/** How a payment was made: lets people see how much went on the card or by transfer. */
export const PAID_WITH = ['cash', 'card', 'transfer', 'other'] as const;

/**
 * Which money a record, category or saving is in: 'main' (the account's currency) or 'usd' (dollars kept as
 * their own money next to it: own budgets, own savings, never exchanged).
 */
export const BUDGET_WALLETS = ['main', 'usd'] as const;
export type BudgetWallet = (typeof BUDGET_WALLETS)[number];
const wallet = z.enum(BUDGET_WALLETS).default('main');
export const budgetWalletQuerySchema = z.object({ wallet });

const isoDay = z.iso.date();
/** A short emoji or symbol shown on the category / goal (optional). */
const emoji = z.string().trim().max(8).default('');
/** A money amount that may be left empty (no monthly limit). */
const optionalMoney = z
  .union([moneyTextSchema, z.literal(''), z.null()])
  .optional()
  .transform((v) => (typeof v === 'number' ? v : null));

/**
 * The categories offered at set-up. A category made from one keeps its key, so the app shows its name in the
 * person's language (changing language changes it too) until they rename it.
 */
export const BUDGET_STARTER_KEYS = ['salary', 'side_income', 'from_family', 'food', 'eating_out', 'rent', 'utilities', 'phone', 'transport', 'family', 'loans', 'shopping', 'health', 'education', 'fun', 'other'] as const;

export const budgetCategorySchema = z.object({
  kind: z.enum(BUDGET_KINDS),
  wallet,
  name: z.string().trim().min(1).max(60),
  emoji,
  /** Spending categories: the most to spend on it in a month (empty = no limit). */
  monthlyLimit: optionalMoney,
});
export const budgetCategoryUpdateSchema = budgetCategorySchema.omit({ kind: true, wallet: true }).partial();
export const budgetSetupCategorySchema = budgetCategorySchema.extend({ key: z.enum(BUDGET_STARTER_KEYS).optional() });

export const budgetEntrySchema = z.object({
  kind: z.enum(BUDGET_KINDS),
  wallet,
  amount: moneyTextSchema,
  occurredOn: isoDay,
  categoryId: z.string().uuid().nullable().default(null),
  note: z.string().trim().max(300).default(''),
  paidWith: z.enum(PAID_WITH).default('cash'),
  /**
   * Income only, when loan repayment from salary is on: cut this month's loan repayments from it. Left out, it
   * is done for the Salary category.
   */
  cutLoans: z.boolean().optional(),
});

export const budgetListQuerySchema = z.object({
  wallet,
  month: monthSchema.optional(),
  day: isoDay.optional(),
  kind: z.enum(BUDGET_KINDS).optional(),
  categoryId: z.string().uuid().optional(),
  q: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).max(100_000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(30),
});

/** A bill paid every month (rent, phone, internet, electricity, loan, school fees) and the day it is due. */
export const budgetBillSchema = z.object({
  name: z.string().trim().min(1).max(60),
  amount: moneyTextSchema,
  dueDay: z.coerce.number().int().min(1).max(31),
  categoryId: z.string().uuid().nullable().default(null),
  isActive: z.boolean().default(true),
});

/** Paying a bill records it as spending (amount can differ, e.g. this month's electricity). */
export const budgetBillPaySchema = z.object({
  amount: moneyTextSchema.optional(),
  occurredOn: isoDay.optional(),
  paidWith: z.enum(PAID_WITH).default('transfer'),
});

/** Something to save for: a phone, Umrah, a wedding, an emergency fund. */
export const BUDGET_GOAL_KINDS = ['goal', 'emergency'] as const;
export const budgetGoalSchema = z.object({
  /** 'emergency': the one emergency fund (money kept for sudden needs); it cannot be changed later. */
  kind: z.enum(BUDGET_GOAL_KINDS).default('goal'),
  /** Goals can be in dollars too; the emergency fund is in the main currency. */
  wallet,
  name: z.string().trim().min(1).max(60),
  emoji,
  target: moneyTextSchema,
  /** When the money is needed (optional): shows how much to save each month. */
  targetDate: z.union([isoDay, z.literal(''), z.null()]).optional().transform((v) => v || null),
});

/** Put money into savings with no goal ("My savings", one per wallet), or take some out. */
export const budgetSavingsMoveSchema = z.object({
  wallet,
  direction: z.enum(['add', 'take']),
  amount: moneyTextSchema,
  occurredOn: isoDay.optional(),
  note: z.string().trim().max(200).default(''),
});

/** Gravity Budget: keep dollars as their own money too (own records, budgets and savings). */
export const budgetWalletsSchema = z.object({ usd: z.boolean() });

/** Put money into a goal, or take some out. */
export const budgetGoalMoveSchema = z.object({
  direction: z.enum(['add', 'take']),
  amount: moneyTextSchema,
  occurredOn: isoDay.optional(),
  note: z.string().trim().max(200).default(''),
});

/** Gravity Budget features Super Admin can turn on early for one account, or for every account. */
export const BUDGET_FEATURES = ['loans'] as const;
export type BudgetFeature = (typeof BUDGET_FEATURES)[number];

/** Loans: money the person lent (gave) or borrowed (took), and money coming back (received) or paid back (repaid). */
export const BUDGET_LOAN_SIDES = ['gave', 'took'] as const;
export type BudgetLoanSide = (typeof BUDGET_LOAN_SIDES)[number];
export const BUDGET_LOAN_KINDS = ['gave', 'took', 'received', 'repaid'] as const;
export type BudgetLoanKind = (typeof BUDGET_LOAN_KINDS)[number];

const personName = z.string().trim().min(1).max(60);
const personPhone = z.string().trim().max(30).default('');

/** A new loan: to someone already in the list (personId) or a new person (name, phone). */
export const budgetLoanSchema = z
  .object({
    side: z.enum(BUDGET_LOAN_SIDES),
    personId: z.string().uuid().optional(),
    name: personName.optional(),
    phone: personPhone,
    amount: moneyTextSchema,
    occurredOn: isoDay,
    dueOn: isoDay.nullable().default(null),
    note: z.string().trim().max(300).default(''),
  })
  .refine((v) => v.personId || v.name, { path: ['name'], message: 'required' });

/** Money coming back (gave side) or paid back (took side): an amount, or everything still owed. */
export const budgetLoanPaymentSchema = z.object({
  side: z.enum(BUDGET_LOAN_SIDES),
  amount: moneyTextSchema.optional(),
  all: z.boolean().default(false),
  occurredOn: isoDay,
  note: z.string().trim().max(300).default(''),
});

export const budgetLoanPersonSchema = z.object({ name: personName, phone: personPhone });

/** Loan repayment from salary: on or off (the person's own setting). */
export const budgetSalaryLoansSwitchSchema = z.object({ on: z.boolean() });

/** A loan paid back from the salary: what is still owed now and how much is paid each month. */
export const budgetSalaryLoanSchema = z.object({
  name: z.string().trim().min(1).max(60),
  owed: moneyTextSchema,
  monthly: moneyTextSchema,
  isActive: z.boolean().default(true),
});

/**
 * Reminders the person wants on their phone (and by email when no phone is set up): bills due, salary day,
 * spending limits, a weekly summary and the plan ending. salaryDay: the day of the month salary usually comes.
 */
export const BUDGET_NOTIFY_KINDS = ['bills', 'salary', 'limits', 'weekly', 'plan'] as const;
export type BudgetNotifyKind = (typeof BUDGET_NOTIFY_KINDS)[number];
export const budgetNotifySchema = z.object({
  bills: z.boolean(),
  salary: z.boolean(),
  limits: z.boolean(),
  weekly: z.boolean(),
  plan: z.boolean(),
  email: z.boolean(),
  salaryDay: z.coerce.number().int().min(1).max(31).nullable(),
});
export type BudgetNotify = z.infer<typeof budgetNotifySchema>;
export const defaultBudgetNotify = (): BudgetNotify => ({ bills: true, salary: true, limits: true, weekly: true, plan: true, email: true, salaryDay: null });

/** A browser's push subscription (from PushManager.subscribe). */
export const pushSubscriptionSchema = z.object({
  endpoint: z.string().url().max(1000),
  keys: z.object({ p256dh: z.string().min(10).max(200), auth: z.string().min(8).max(100) }),
});
