import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { BedDouble, Check, ExternalLink, FileText, Search, X } from 'lucide-react';
import { ApiError, saApi } from '../../lib/api';
import { useFormat } from '../../lib/format';
import { useErrorMessage, useFieldErrors } from '../../lib/useApiError';
import { Alert, Badge, Card, CardHeader, EmptyState, Ltr, PageHeader, SkeletonRows, StatCard, type BadgeTone } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import { Dialog } from '../../components/ui/Dialog';
import { DataTable, type Column } from '../../components/ui/Table';
import { Tabs } from '../../components/ui/Tabs';

/**
 * OceanX Housekeeping console. Housekeeping is its own app with its own database
 * (housekeeping.oceanx.app); these pages manage it through /api/superadmin/housekeeping,
 * which talks to Housekeeping server-to-server.
 */

export const HOUSEKEEPING_SITE = 'https://housekeeping.oceanx.app';

type SubStatus = 'trialing' | 'pending_payment' | 'active' | 'expired' | 'suspended';
type PayStatus = 'submitted' | 'verified' | 'rejected';

interface HkOverview {
  total_users: number;
  new_users_30d: number;
  total_properties: number;
  total_rooms: number;
  active_subscriptions: number;
  trialing: number;
  expired: number;
  suspended: number;
  pending_payments: number;
  verified_revenue: number;
  revenue_30d: number;
  currency: string;
}
interface HkAccountRow {
  id: string;
  email: string;
  full_name: string | null;
  company_name: string | null;
  phone: string | null;
  created_at: string;
  property_count: number;
  room_count: number;
  subscription_status: SubStatus | null;
  effective_status: SubStatus | null;
  billing_cycle: 'monthly' | 'annual' | null;
  trial_ends_at: string | null;
  current_period_end: string | null;
  pending_payments: number;
}
interface HkPayment {
  id: string;
  user_id: string;
  email: string;
  full_name: string | null;
  billing_cycle: 'monthly' | 'annual';
  amount: number;
  currency: string;
  transfer_reference: string;
  paid_on: string;
  has_receipt?: boolean;
  receipt_path?: string | null;
  notes: string | null;
  status: PayStatus;
  admin_notes: string | null;
  reviewed_at: string | null;
  created_at: string;
}
interface HkHistory {
  id: string;
  action: string;
  billing_cycle: string | null;
  amount: number | null;
  period_start: string | null;
  period_end: string | null;
  notes: string | null;
  created_at: string;
}
interface HkAccountDetail {
  profile: { id: string; email: string; full_name: string | null; company_name: string | null; phone: string | null; created_at: string };
  subscription: {
    status: SubStatus;
    effective_status: SubStatus;
    billing_cycle: 'monthly' | 'annual' | null;
    trial_ends_at: string | null;
    current_period_start: string | null;
    current_period_end: string | null;
    suspended_reason: string | null;
  } | null;
  properties: { id: string; name: string; address: string | null; room_count: number; created_at: string }[];
  payments: HkPayment[];
  history: HkHistory[];
}
interface HkSettings {
  plan_name: string;
  currency: string;
  monthly_price: number;
  annual_price: number;
  trial_days: number;
  bank_name: string | null;
  account_name: string | null;
  account_number: string | null;
  payment_instructions: string | null;
  support_email: string | null;
  support_phone: string | null;
}

const STATUS_TONE: Record<SubStatus, BadgeTone> = { trialing: 'blue', pending_payment: 'amber', active: 'green', expired: 'gray', suspended: 'red' };
const PAY_TONE: Record<PayStatus, BadgeTone> = { submitted: 'amber', verified: 'green', rejected: 'red' };

/** Housekeeping's own words when one of its rules says no; otherwise the translated error. */
function useHkError() {
  const { t } = useTranslation();
  const base = useErrorMessage();
  return (err: unknown) => {
    if (err instanceof ApiError) {
      if (typeof err.details.message === 'string' && err.details.message) return err.details.message;
      if (err.details.housekeeping) return t('housekeeping.unreachable');
    }
    return base(err);
  };
}

const invalidate = (qc: ReturnType<typeof useQueryClient>) => void qc.invalidateQueries({ queryKey: ['sa', 'housekeeping'] });

/** Shown when OceanX Admin is not linked to Housekeeping yet, or Housekeeping does not answer. */
function Unreachable({ error }: { error: unknown }) {
  const { t } = useTranslation();
  const msg = useHkError();
  const notSetUp = error instanceof ApiError && error.details.housekeeping === 'not_configured';
  return <Alert tone="amber" title={notSetUp ? t('housekeeping.not_linked') : t('housekeeping.unreachable')}>{notSetUp ? t('housekeeping.not_linked_hint') : msg(error)}</Alert>;
}

export function StatusBadge({ status }: { status: SubStatus | null }) {
  const { t } = useTranslation();
  if (!status) return <Badge tone="gray">—</Badge>;
  return <Badge tone={STATUS_TONE[status]}>{t(`housekeeping.status.${status}`)}</Badge>;
}

// --------------------------------------------------------------------- overview (inside the project page)

/** Numbers and shortcuts on the OceanX Housekeeping project page. */
export function HousekeepingConsoleLinks() {
  const { t } = useTranslation();
  const f = useFormat();
  const q = useQuery({ queryKey: ['sa', 'housekeeping', 'overview'], queryFn: () => saApi.get<HkOverview>('/housekeeping/overview'), retry: false });
  const o = q.data;
  const links: [string, string][] = [
    ['/superadmin/housekeeping/accounts', 'housekeeping.accounts'],
    ['/superadmin/housekeeping/payments', 'housekeeping.payments'],
    ['/superadmin/housekeeping/plan', 'housekeeping.plan_title'],
  ];
  return (
    <section aria-label={t('housekeeping.console')} className="space-y-3">
      <h2 className="text-lg font-semibold">{t('housekeeping.console')}</h2>
      <p className="-mt-2 text-sm text-slate-500">
        {t('housekeeping.site')}{' '}
        <a href={HOUSEKEEPING_SITE} target="_blank" rel="noreferrer" className="font-medium text-brand-700 hover:underline dark:text-brand-300" dir="ltr">
          {HOUSEKEEPING_SITE.replace(/^https?:\/\//, '')}
        </a>
      </p>
      {q.error ? (
        <Unreachable error={q.error} />
      ) : (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard label={t('housekeeping.stat_customers')} value={o ? f.number(o.total_users) : '…'} hint={o ? t('housekeeping.stat_new', { count: o.new_users_30d }) : undefined} />
          <StatCard label={t('housekeeping.stat_paying')} value={o ? f.number(o.active_subscriptions) : '…'} hint={o ? t('housekeeping.stat_trialing', { count: o.trialing }) : undefined} tone="green" />
          <StatCard label={t('housekeeping.stat_pending')} value={o ? f.number(o.pending_payments) : '…'} tone="amber" />
          <StatCard label={t('housekeeping.stat_revenue_30d')} value={o ? <Ltr>{f.money(o.revenue_30d, o.currency)}</Ltr> : '…'} hint={o ? t('housekeeping.stat_rooms', { count: o.total_rooms }) : undefined} tone="violet" />
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {links.map(([to, label]) => (
          <Link key={to} to={to} className="flex items-center gap-2 rounded-xl bg-white p-3 text-sm font-medium shadow-sm ring-1 ring-slate-200 hover:ring-brand-500 dark:bg-slate-900 dark:ring-slate-800">
            <BedDouble className="size-4 shrink-0 text-slate-500" />
            <span className="min-w-0 truncate">{t(label)}</span>
            {to.endsWith('/payments') && (o?.pending_payments ?? 0) > 0 && <Badge tone="amber">{o!.pending_payments}</Badge>}
          </Link>
        ))}
      </div>
    </section>
  );
}

// --------------------------------------------------------------------- accounts

export function HousekeepingAccountsPage() {
  const { t } = useTranslation();
  const f = useFormat();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [debounced, setDebounced] = useState('');
  useEffect(() => {
    const id = setTimeout(() => setDebounced(search.trim()), 300);
    return () => clearTimeout(id);
  }, [search]);
  const q = useQuery({
    queryKey: ['sa', 'housekeeping', 'accounts', debounced],
    queryFn: () => saApi.get<{ items: HkAccountRow[] }>(`/housekeeping/accounts${debounced ? `?search=${encodeURIComponent(debounced)}` : ''}`),
    placeholderData: keepPreviousData,
    retry: false,
  });
  const until = (r: HkAccountRow) => (r.effective_status === 'trialing' ? r.trial_ends_at : r.current_period_end);
  const columns: Column<HkAccountRow>[] = [
    {
      key: 'name',
      header: t('housekeeping.customer'),
      cell: (r) => (
        <div className="min-w-0">
          <p className="truncate font-medium text-slate-900 dark:text-slate-100" dir="auto">
            {r.company_name || r.full_name || r.email}
          </p>
          <p className="truncate text-xs text-slate-500" dir="ltr">
            {r.email}
          </p>
        </div>
      ),
    },
    { key: 'status', header: t('common.status'), cell: (r) => <StatusBadge status={r.effective_status} /> },
    { key: 'until', header: t('housekeeping.until'), cell: (r) => f.date(until(r)), hideOnMobile: true },
    { key: 'rooms', header: t('housekeeping.rooms'), cell: (r) => f.number(Number(r.room_count)), hideOnMobile: true },
    { key: 'pending', header: t('housekeeping.payments_waiting'), cell: (r) => (Number(r.pending_payments) > 0 ? <Badge tone="amber">{r.pending_payments}</Badge> : '—'), hideOnMobile: true },
    { key: 'joined', header: t('housekeeping.joined'), cell: (r) => f.date(r.created_at), hideOnMobile: true },
  ];
  return (
    <div>
      <PageHeader title={t('housekeeping.accounts')} description={t('housekeeping.accounts_subtitle')} />
      <Card padded={false}>
        <div className="border-b border-slate-100 p-4 dark:border-slate-800">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('housekeeping.search')}
              aria-label={t('housekeeping.search')}
              className="w-full rounded-xl border-0 bg-slate-50 py-2.5 ps-9 pe-3 text-sm ring-1 ring-slate-200 focus:ring-2 focus:ring-brand-600 focus:outline-none dark:bg-slate-800 dark:ring-slate-700"
            />
          </div>
        </div>
        {q.error ? (
          <div className="p-4">
            <Unreachable error={q.error} />
          </div>
        ) : !q.data ? (
          <SkeletonRows rows={6} />
        ) : q.data.items.length === 0 ? (
          <EmptyState icon={<BedDouble className="size-6" />} title={t('housekeeping.no_accounts')} />
        ) : (
          <DataTable columns={columns} rows={q.data.items} rowKey={(r) => r.id} onRowClick={(r) => navigate(`/superadmin/housekeeping/accounts/${r.id}`)} />
        )}
      </Card>
    </div>
  );
}

export function HousekeepingAccountPage() {
  const { t } = useTranslation();
  const f = useFormat();
  const { id = '' } = useParams();
  const qc = useQueryClient();
  const hkErr = useHkError();
  const q = useQuery({ queryKey: ['sa', 'housekeeping', 'account', id], queryFn: () => saApi.get<HkAccountDetail>(`/housekeeping/accounts/${id}`), retry: false });
  const [dialog, setDialog] = useState<null | 'activate' | 'extend' | 'suspend'>(null);
  const [cycle, setCycle] = useState<'monthly' | 'annual'>('monthly');
  const [days, setDays] = useState('7');
  const [text, setText] = useState('');
  const close = () => {
    setDialog(null);
    setText('');
  };
  const act = useMutation({
    mutationFn: (a: { path: string; body: unknown }) => saApi.post(`/housekeeping/accounts/${id}/${a.path}`, a.body),
    onSuccess: () => {
      toast.success(t('common.saved'));
      close();
      invalidate(qc);
    },
    onError: (e) => toast.error(hkErr(e)),
  });
  const fieldErr = useFieldErrors(act.error);

  if (q.error) return <Unreachable error={q.error} />;
  if (!q.data) return <SkeletonRows rows={8} />;
  const { profile, subscription: s, properties, payments, history } = q.data;
  const st = s?.effective_status ?? null;
  return (
    <div className="space-y-6">
      <PageHeader
        back={
          <Link to="/superadmin/housekeeping/accounts" className="text-sm text-brand-700 hover:underline dark:text-brand-300">
            ← {t('housekeeping.accounts')}
          </Link>
        }
        title={<span dir="auto">{profile.company_name || profile.full_name || profile.email}</span>}
        description={
          <span dir="ltr">
            {profile.email}
            {profile.phone ? ` · ${profile.phone}` : ''}
          </span>
        }
        actions={<StatusBadge status={st} />}
      />

      <Card>
        <CardHeader title={t('housekeeping.subscription')} />
        {s ? (
          <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-slate-500">{t('common.status')}</dt>
              <dd className="mt-0.5">
                <StatusBadge status={st} />
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">{t('housekeeping.billing')}</dt>
              <dd className="mt-0.5 font-medium">{s.billing_cycle ? t(`housekeeping.cycle.${s.billing_cycle}`) : '—'}</dd>
            </div>
            <div>
              <dt className="text-slate-500">{t('housekeeping.trial_ends')}</dt>
              <dd className="mt-0.5 font-medium">{f.date(s.trial_ends_at)}</dd>
            </div>
            <div>
              <dt className="text-slate-500">{t('housekeeping.paid_until')}</dt>
              <dd className="mt-0.5 font-medium">{f.date(s.current_period_end)}</dd>
            </div>
            {s.suspended_reason && (
              <div className="sm:col-span-2 lg:col-span-4">
                <dt className="text-slate-500">{t('housekeeping.suspended_reason')}</dt>
                <dd className="mt-0.5" dir="auto">
                  {s.suspended_reason}
                </dd>
              </div>
            )}
          </dl>
        ) : (
          <p className="text-sm text-slate-500">{t('housekeeping.no_subscription')}</p>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          <Button onClick={() => setDialog('activate')}>{t('housekeeping.activate')}</Button>
          <Button variant="secondary" onClick={() => setDialog('extend')}>
            {t('housekeeping.extend')}
          </Button>
          {s?.status === 'suspended' ? (
            <Button variant="secondary" loading={act.isPending} onClick={() => act.mutate({ path: 'reactivate', body: {} })}>
              {t('housekeeping.reactivate')}
            </Button>
          ) : (
            <Button variant="danger" onClick={() => setDialog('suspend')}>
              {t('housekeeping.suspend')}
            </Button>
          )}
        </div>
        <p className="mt-3 text-xs text-slate-500">{t('housekeeping.activate_hint')}</p>
      </Card>

      <Card padded={false}>
        <div className="px-5 pt-5">
          <CardHeader title={t('housekeeping.payments')} />
        </div>
        <PaymentsList items={payments} showCustomer={false} />
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title={t('housekeeping.properties')} />
          {properties.length === 0 ? (
            <p className="text-sm text-slate-500">{t('housekeeping.no_properties')}</p>
          ) : (
            <ul className="divide-y divide-slate-100 text-sm dark:divide-slate-800">
              {properties.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="min-w-0 truncate font-medium" dir="auto">
                    {p.name}
                  </span>
                  <span className="shrink-0 text-slate-500">{t('housekeeping.stat_rooms', { count: Number(p.room_count) })}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <CardHeader title={t('housekeeping.history')} />
          {history.length === 0 ? (
            <p className="text-sm text-slate-500">—</p>
          ) : (
            <ol className="space-y-3 text-sm">
              {history.slice(0, 30).map((h) => (
                <li key={h.id} className="flex gap-3">
                  <span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand-500" />
                  <div className="min-w-0">
                    <p className="font-medium">
                      {t(`housekeeping.action.${h.action}`, { defaultValue: h.action })}
                      {h.period_end ? <span className="font-normal text-slate-500"> · {t('housekeeping.until_date', { date: f.date(h.period_end) })}</span> : null}
                    </p>
                    {h.notes && (
                      <p className="text-slate-500" dir="auto">
                        {h.notes}
                      </p>
                    )}
                    <p className="text-xs text-slate-400">{f.dateTime(h.created_at)}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>

      <Dialog
        open={dialog === 'activate'}
        onClose={close}
        title={t('housekeeping.activate')}
        description={t('housekeeping.activate_hint')}
        footer={
          <Button loading={act.isPending} onClick={() => act.mutate({ path: 'activate', body: { cycle, notes: text || undefined } })}>
            {t('housekeeping.activate')}
          </Button>
        }
      >
        <div className="space-y-4">
          <Select label={t('housekeeping.billing')} value={cycle} onChange={(e) => setCycle(e.target.value as 'monthly' | 'annual')}>
            <option value="monthly">{t('housekeeping.cycle.monthly')}</option>
            <option value="annual">{t('housekeeping.cycle.annual')}</option>
          </Select>
          <Textarea label={t('housekeeping.note')} value={text} onChange={(e) => setText(e.target.value)} maxLength={500} rows={2} />
        </div>
      </Dialog>
      <Dialog
        open={dialog === 'extend'}
        onClose={close}
        title={t('housekeeping.extend')}
        description={t('housekeeping.extend_hint')}
        footer={
          <Button loading={act.isPending} onClick={() => act.mutate({ path: 'extend', body: { days: Number(days), notes: text || undefined } })}>
            {t('housekeeping.extend')}
          </Button>
        }
      >
        <div className="space-y-4">
          <Input label={t('housekeeping.days')} type="number" inputMode="numeric" min={1} max={730} value={days} onChange={(e) => setDays(e.target.value)} error={fieldErr('days')} />
          <Textarea label={t('housekeeping.note')} value={text} onChange={(e) => setText(e.target.value)} maxLength={500} rows={2} />
        </div>
      </Dialog>
      <Dialog
        open={dialog === 'suspend'}
        onClose={close}
        title={t('housekeeping.suspend')}
        description={t('housekeeping.suspend_hint')}
        footer={
          <Button variant="danger" loading={act.isPending} onClick={() => act.mutate({ path: 'suspend', body: { reason: text } })}>
            {t('housekeeping.suspend')}
          </Button>
        }
      >
        <Textarea label={t('housekeeping.reason')} value={text} onChange={(e) => setText(e.target.value)} maxLength={500} rows={3} error={fieldErr('reason')} required />
      </Dialog>
    </div>
  );
}

// --------------------------------------------------------------------- payments

const receiptUrl = (p: HkPayment) => `/api/superadmin/housekeeping/payments/${p.id}/receipt`;

/** Transfers customers say they made. Approve only after seeing the money in the bank. */
function PaymentsList({ items, showCustomer = true }: { items: HkPayment[]; showCustomer?: boolean }) {
  const { t } = useTranslation();
  const f = useFormat();
  const qc = useQueryClient();
  const hkErr = useHkError();
  const [approving, setApproving] = useState<HkPayment | null>(null);
  const [rejecting, setRejecting] = useState<HkPayment | null>(null);
  const [note, setNote] = useState('');
  const review = useMutation({
    mutationFn: (a: { p: HkPayment; approve: boolean }) => saApi.post(`/housekeeping/payments/${a.p.id}/review`, { approve: a.approve, notes: note || undefined }),
    onSuccess: (_, a) => {
      toast.success(a.approve ? t('housekeeping.approved_toast') : t('housekeeping.rejected_toast'));
      setApproving(null);
      setRejecting(null);
      setNote('');
      invalidate(qc);
    },
    onError: (e) => toast.error(hkErr(e)),
  });
  const fieldErr = useFieldErrors(review.error);
  if (!items.length) return <EmptyState icon={<FileText className="size-6" />} title={t('housekeeping.no_payments')} />;
  const hasReceipt = (p: HkPayment) => p.has_receipt ?? !!p.receipt_path;
  return (
    <>
      <ul className="divide-y divide-slate-100 dark:divide-slate-800">
        {items.map((p) => (
          <li key={p.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base font-semibold tabular-nums">
                  <Ltr>{f.money(p.amount, p.currency)}</Ltr>
                </span>
                <Badge tone={PAY_TONE[p.status]}>{t(`housekeeping.pay_status.${p.status}`)}</Badge>
                <span className="text-xs text-slate-500">{t(`housekeeping.cycle.${p.billing_cycle}`)}</span>
              </div>
              {showCustomer && (
                <Link to={`/superadmin/housekeeping/accounts/${p.user_id}`} className="block truncate text-sm font-medium text-brand-700 hover:underline dark:text-brand-300" dir="auto">
                  {p.full_name || p.email} <span className="font-normal text-slate-500" dir="ltr">· {p.email}</span>
                </Link>
              )}
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t('housekeeping.reference')}: <span dir="ltr">{p.transfer_reference}</span> · {t('housekeeping.paid_on')} {f.date(p.paid_on)}
              </p>
              {p.notes && (
                <p className="text-sm text-slate-500" dir="auto">
                  “{p.notes}”
                </p>
              )}
              {p.admin_notes && (
                <p className="text-xs text-slate-500" dir="auto">
                  {t('housekeeping.review_note')}: {p.admin_notes}
                </p>
              )}
              <p className="text-xs text-slate-400">
                {t('housekeeping.submitted')} {f.dateTime(p.created_at)}
                {p.reviewed_at ? ` · ${t('housekeeping.reviewed')} ${f.dateTime(p.reviewed_at)}` : ''}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              {hasReceipt(p) && (
                <a href={receiptUrl(p)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-brand-700 ring-1 ring-slate-200 hover:bg-slate-50 dark:text-brand-300 dark:ring-slate-700">
                  <ExternalLink className="size-4" /> {t('housekeeping.receipt')}
                </a>
              )}
              {p.status === 'submitted' && (
                <>
                  <Button size="sm" icon={<Check className="size-4" />} onClick={() => setApproving(p)}>
                    {t('housekeeping.approve')}
                  </Button>
                  <Button size="sm" variant="secondary" icon={<X className="size-4" />} onClick={() => setRejecting(p)}>
                    {t('housekeeping.reject')}
                  </Button>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
      <Dialog
        open={!!approving}
        onClose={() => setApproving(null)}
        title={t('housekeeping.approve_title')}
        description={approving ? `${approving.full_name || approving.email} · ${f.money(approving.amount, approving.currency)}` : undefined}
        footer={
          <Button loading={review.isPending} onClick={() => approving && review.mutate({ p: approving, approve: true })}>
            {t('housekeeping.approve_confirm')}
          </Button>
        }
      >
        <div className="space-y-4">
          <Alert tone="amber">{t('housekeeping.approve_warning')}</Alert>
          <Textarea label={t('housekeeping.note')} value={note} onChange={(e) => setNote(e.target.value)} maxLength={900} rows={2} />
        </div>
      </Dialog>
      <Dialog
        open={!!rejecting}
        onClose={() => setRejecting(null)}
        title={t('housekeeping.reject_title')}
        footer={
          <Button variant="danger" loading={review.isPending} onClick={() => rejecting && review.mutate({ p: rejecting, approve: false })}>
            {t('housekeeping.reject')}
          </Button>
        }
      >
        <Textarea label={t('housekeeping.reason')} value={note} onChange={(e) => setNote(e.target.value)} maxLength={900} rows={3} error={fieldErr('notes')} required />
      </Dialog>
    </>
  );
}

export function HousekeepingPaymentsPage() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<PayStatus | 'all'>('submitted');
  const q = useQuery({
    queryKey: ['sa', 'housekeeping', 'payments', status],
    queryFn: () => saApi.get<{ items: HkPayment[] }>(`/housekeeping/payments?status=${status}`),
    placeholderData: keepPreviousData,
    retry: false,
  });
  return (
    <div>
      <PageHeader title={t('housekeeping.payments')} description={t('housekeeping.payments_subtitle')} />
      <div className="mb-4">
        <Tabs
          value={status}
          onChange={setStatus}
          tabs={[
            { value: 'submitted', label: t('housekeeping.pay_status.submitted') },
            { value: 'verified', label: t('housekeeping.pay_status.verified') },
            { value: 'rejected', label: t('housekeeping.pay_status.rejected') },
            { value: 'all', label: t('common.all') },
          ]}
        />
      </div>
      <Card padded={false}>{q.error ? <div className="p-4"><Unreachable error={q.error} /></div> : !q.data ? <SkeletonRows rows={5} /> : <PaymentsList items={q.data.items} />}</Card>
    </div>
  );
}

// --------------------------------------------------------------------- plan, prices and bank details

export function HousekeepingPlanPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const hkErr = useHkError();
  const q = useQuery({ queryKey: ['sa', 'housekeeping', 'settings'], queryFn: () => saApi.get<HkSettings>('/housekeeping/settings'), retry: false });
  const [form, setForm] = useState<Record<string, string>>({});
  useEffect(() => {
    if (!q.data) return;
    setForm(Object.fromEntries(Object.entries(q.data).map(([k, v]) => [k, v === null || v === undefined ? '' : String(v)])));
  }, [q.data]);
  const save = useMutation({
    mutationFn: () =>
      saApi.put('/housekeeping/settings', {
        monthly_price: Number(form.monthly_price || 0),
        annual_price: Number(form.annual_price || 0),
        trial_days: Number(form.trial_days || 0),
        bank_name: form.bank_name || null,
        account_name: form.account_name || null,
        account_number: form.account_number || null,
        payment_instructions: form.payment_instructions || null,
        support_email: form.support_email || null,
        support_phone: form.support_phone || null,
      }),
    onSuccess: () => {
      toast.success(t('common.saved'));
      invalidate(qc);
    },
    onError: (e) => toast.error(hkErr(e)),
  });
  const fieldErr = useFieldErrors(save.error);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader title={t('housekeeping.plan_title')} description={t('housekeeping.plan_subtitle')} />
      {q.error ? (
        <Unreachable error={q.error} />
      ) : !q.data ? (
        <Card padded={false}>
          <SkeletonRows rows={6} />
        </Card>
      ) : (
        <form
          className="space-y-6"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            save.mutate();
          }}
        >
          <Card>
            <CardHeader title={q.data.plan_name} description={t('housekeeping.plan_hint', { currency: q.data.currency })} />
            <div className="grid gap-4 sm:grid-cols-3">
              <Input label={t('housekeeping.monthly_price')} type="number" inputMode="decimal" min={0} step="0.01" value={form.monthly_price ?? ''} onChange={set('monthly_price')} error={fieldErr('monthly_price')} required />
              <Input label={t('housekeeping.annual_price')} type="number" inputMode="decimal" min={0} step="0.01" value={form.annual_price ?? ''} onChange={set('annual_price')} error={fieldErr('annual_price')} required />
              <Input label={t('housekeeping.trial_days')} type="number" inputMode="numeric" min={0} max={90} value={form.trial_days ?? ''} onChange={set('trial_days')} error={fieldErr('trial_days')} hint={t('housekeeping.trial_hint')} />
            </div>
          </Card>
          <Card>
            <CardHeader title={t('housekeeping.bank_title')} description={t('housekeeping.bank_hint')} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label={t('housekeeping.bank_name')} value={form.bank_name ?? ''} onChange={set('bank_name')} maxLength={120} error={fieldErr('bank_name')} />
              <Input label={t('housekeeping.account_name')} value={form.account_name ?? ''} onChange={set('account_name')} maxLength={120} error={fieldErr('account_name')} />
              <Input className="sm:col-span-2" label={t('housekeeping.account_number')} value={form.account_number ?? ''} onChange={set('account_number')} maxLength={60} dir="ltr" error={fieldErr('account_number')} />
              <Textarea className="sm:col-span-2" label={t('housekeeping.payment_instructions')} value={form.payment_instructions ?? ''} onChange={set('payment_instructions')} maxLength={2000} rows={3} />
              <Input type="email" label={t('housekeeping.support_email')} value={form.support_email ?? ''} onChange={set('support_email')} maxLength={200} dir="ltr" error={fieldErr('support_email')} />
              <Input type="tel" label={t('housekeeping.support_phone')} value={form.support_phone ?? ''} onChange={set('support_phone')} maxLength={40} dir="ltr" error={fieldErr('support_phone')} />
            </div>
          </Card>
          <div className="flex justify-end">
            <Button type="submit" loading={save.isPending}>
              {t('common.save')}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

/** /superadmin/housekeeping: the console's start page. */
export function HousekeepingHomePage() {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <PageHeader title={t('housekeeping.name')} description={t('housekeeping.tagline')} />
      <HousekeepingConsoleLinks />
    </div>
  );
}
