import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { saCtx } from '../../guards/superadmin';
import { audit } from '../../lib/audit';
import { idParam } from '../../lib/params';
import { detectImage } from '../../lib/storage';
import { parse } from '../../lib/validation';
import { hkCall, hkReceipt, housekeepingLink } from '../../services/housekeeping';

const note = z.string().trim().max(500).optional();
const nullable = (n: number) => z.string().trim().max(n).nullish();

const settingsSchema = z.object({
  monthly_price: z.coerce.number().min(0).max(1_000_000),
  annual_price: z.coerce.number().min(0).max(1_000_000),
  trial_days: z.coerce.number().int().min(0).max(90),
  bank_name: nullable(120),
  account_name: nullable(120),
  account_number: nullable(60),
  payment_instructions: nullable(2000),
  support_email: nullable(200),
  support_phone: nullable(40),
});

/**
 * OceanX Housekeeping console (/api/superadmin/housekeeping/*). Housekeeping keeps
 * its own customers and database; these routes pass Super Admin's requests to
 * its server-to-server API and record every change in Super Admin's activity log.
 * Payments are only marked verified when a super admin approves them here.
 */
export async function housekeepingAdminRoutes(app: FastifyInstance) {
  const { db, config } = app.deps;
  const saAudit = (ctx: ReturnType<typeof saCtx>) => ({ actorType: 'super_admin' as const, actorId: ctx.admin.id, actorName: ctx.admin.name });
  const actor = (ctx: ReturnType<typeof saCtx>) => ctx.admin.name;

  app.get('/housekeeping/status', async () => housekeepingLink(config));

  app.get('/housekeeping/overview', async () => hkCall(config, 'overview'));

  app.get('/housekeeping/accounts', async (req) => {
    const q = parse(z.object({ search: z.string().trim().max(100).optional() }), req.query);
    return hkCall(config, 'accounts', { query: { search: q.search } });
  });

  app.get('/housekeeping/accounts/:id', async (req) => hkCall(config, `accounts/${idParam(req)}`));

  app.post('/housekeeping/accounts/:id/activate', async (req) => {
    const ctx = saCtx(req);
    const id = idParam(req);
    const b = parse(z.object({ cycle: z.enum(['monthly', 'annual']), notes: note }), req.body ?? {});
    const out = await hkCall(config, `accounts/${id}/activate`, { method: 'POST', body: b, actor: actor(ctx) });
    await audit(db, { ...saAudit(ctx), action: 'housekeeping.subscription_activated', entityType: 'housekeeping_account', entityId: id, metadata: { cycle: b.cycle }, req });
    return out;
  });

  app.post('/housekeeping/accounts/:id/extend', async (req) => {
    const ctx = saCtx(req);
    const id = idParam(req);
    const b = parse(z.object({ days: z.coerce.number().int().min(1).max(730), notes: note }), req.body ?? {});
    const out = await hkCall(config, `accounts/${id}/extend`, { method: 'POST', body: b, actor: actor(ctx) });
    await audit(db, { ...saAudit(ctx), action: 'housekeeping.subscription_extended', entityType: 'housekeeping_account', entityId: id, metadata: { days: b.days }, req });
    return out;
  });

  app.post('/housekeeping/accounts/:id/suspend', async (req) => {
    const ctx = saCtx(req);
    const id = idParam(req);
    const b = parse(z.object({ reason: z.string().trim().min(3).max(500) }), req.body ?? {});
    const out = await hkCall(config, `accounts/${id}/suspend`, { method: 'POST', body: b, actor: actor(ctx) });
    await audit(db, { ...saAudit(ctx), action: 'housekeeping.subscription_suspended', entityType: 'housekeeping_account', entityId: id, metadata: { reason: b.reason }, req });
    return out;
  });

  app.post('/housekeeping/accounts/:id/reactivate', async (req) => {
    const ctx = saCtx(req);
    const id = idParam(req);
    const out = await hkCall(config, `accounts/${id}/reactivate`, { method: 'POST', body: {}, actor: actor(ctx) });
    await audit(db, { ...saAudit(ctx), action: 'housekeeping.subscription_reactivated', entityType: 'housekeeping_account', entityId: id, req });
    return out;
  });

  app.get('/housekeeping/payments', async (req) => {
    const q = parse(z.object({ status: z.enum(['submitted', 'verified', 'rejected', 'all']).optional() }), req.query);
    return hkCall(config, 'payments', { query: { status: q.status === 'all' ? undefined : (q.status ?? 'submitted') } });
  });

  app.get('/housekeeping/payments/:id/receipt', async (req, reply) => {
    const r = await hkReceipt(config, idParam(req));
    // Only show what is really an image or a PDF; anything else downloads as a file.
    const image = detectImage(r.body);
    const pdf = r.body.subarray(0, 5).toString('latin1') === '%PDF-';
    const type = image ?? (pdf ? 'application/pdf' : 'application/octet-stream');
    reply
      .header('content-type', type)
      .header('content-disposition', image || pdf ? 'inline' : 'attachment')
      .header('x-content-type-options', 'nosniff')
      .header('content-security-policy', "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'")
      .header('cache-control', 'private, no-store');
    return reply.send(r.body);
  });

  app.post('/housekeeping/payments/:id/review', async (req) => {
    const ctx = saCtx(req);
    const id = idParam(req);
    const b = parse(
      z.object({ approve: z.boolean(), notes: z.string().trim().max(900).optional() }).refine((v) => v.approve || (v.notes ?? '').length >= 3, { path: ['notes'], message: 'required' }),
      req.body ?? {},
    );
    const out = await hkCall(config, `payments/${id}/review`, { method: 'POST', body: b, actor: actor(ctx) });
    await audit(db, { ...saAudit(ctx), action: b.approve ? 'housekeeping.payment_approved' : 'housekeeping.payment_rejected', entityType: 'housekeeping_payment', entityId: id, metadata: { notes: b.notes }, req });
    return out;
  });

  app.get('/housekeeping/settings', async () => hkCall(config, 'settings'));

  app.put('/housekeeping/settings', async (req) => {
    const ctx = saCtx(req);
    const b = parse(settingsSchema, req.body ?? {});
    const out = await hkCall(config, 'settings', { method: 'PUT', body: b, actor: actor(ctx) });
    await audit(db, { ...saAudit(ctx), action: 'housekeeping.settings_updated', entityType: 'housekeeping_settings', metadata: { monthly_price: b.monthly_price, annual_price: b.annual_price, trial_days: b.trial_days }, req });
    return out;
  });
}
