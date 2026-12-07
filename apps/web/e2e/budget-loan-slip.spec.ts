import { expect, test } from '@playwright/test';
import { SA_EMAIL, SA_PASSWORD } from './global-setup';

const SHOTS = 'e2e/screenshots';
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

/** Gravity Budget Loans: a loan or a payment can keep an optional slip; one can be added later from the history. */
test('budget loans: optional slip on a loan and a payment', async ({ browser }) => {
  test.setTimeout(120_000);
  const run = Date.now().toString(36);
  const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
  await page.goto('/budget/register');
  await page.getByRole('textbox', { name: /^Your name\*?$/ }).fill('Aminath Rasheed');
  await page.getByLabel('Email').fill(`loanslip-${run}@budget.test`);
  await page.getByLabel('Password').fill('Budget-Pass-1234');
  await page.getByRole('button', { name: 'Start my free trial' }).click();
  await page.getByRole('button', { name: 'Start my budget' }).click();
  await expect(page.getByText('Left to spend this month')).toBeVisible();
  const businessId = await page.evaluate(async () => (await (await fetch('/api/auth/session')).json()).business.id as string);

  const sa = await (await browser.newContext()).newPage();
  await sa.goto('/superadmin/login');
  await sa.getByLabel('Email').fill(SA_EMAIL);
  await sa.getByLabel('Password').fill(SA_PASSWORD);
  await sa.getByRole('button', { name: 'Sign in' }).click();
  await expect(sa).toHaveURL(/superadmin\/hub$/);
  await sa.goto(`/superadmin/budget/accounts/${businessId}`);
  await sa.getByRole('switch', { name: 'Loans' }).click();
  await expect(sa.getByRole('switch', { name: 'Loans' })).toHaveAttribute('aria-checked', 'true');

  await page.reload();
  await page.getByRole('link', { name: 'Loans' }).first().click();

  // A loan with a slip.
  await page.getByRole('button', { name: 'New loan' }).click();
  let d = page.getByRole('dialog');
  await d.getByLabel('Person').fill('Ali');
  await d.getByLabel(/^Amount/).fill('500');
  await expect(d.getByText('Slip or receipt')).toBeVisible();
  await d.locator('#budget-slip').setInputFiles({ name: 'transfer.png', mimeType: 'image/png', buffer: PNG });
  await expect(d.getByText('transfer.png')).toBeVisible();
  await page.screenshot({ path: `${SHOTS}/budget-loan-slip-add.png` });
  await d.getByRole('button', { name: 'Save loan' }).click();
  await expect(page.getByRole('heading', { name: 'Ali' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View slip' })).toHaveCount(1);

  // A payment without a slip, then the slip added later from the history.
  await page.getByRole('button', { name: 'Got money back' }).click();
  d = page.getByRole('dialog');
  await expect(d.getByText('Slip or receipt')).toBeVisible();
  await d.getByLabel(/^Amount/).fill('200');
  await d.getByRole('button', { name: 'Save this amount' }).click();
  await expect(d).toBeHidden();
  await page.getByLabel('Add a photo or PDF').setInputFiles({ name: 'back.png', mimeType: 'image/png', buffer: PNG });
  await expect(page.getByRole('link', { name: 'View slip' })).toHaveCount(2);
  await page.screenshot({ path: `${SHOTS}/budget-loan-slip-history.png` });

  // Take a wrong slip off.
  await page.getByRole('button', { name: 'Remove' }).first().click();
  await expect(page.getByRole('link', { name: 'View slip' })).toHaveCount(1);
});
