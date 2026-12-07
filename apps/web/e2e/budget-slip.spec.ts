import { expect, test } from '@playwright/test';

const SHOTS = 'e2e/screenshots';
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');

/** Gravity Budget: a slip or receipt photo is optional on a record; it can be added, seen and removed. */
test('budget: optional slip on spending', async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 390, height: 844 });
  const run = Date.now().toString(36);
  await page.goto('/budget/register');
  await page.getByRole('textbox', { name: /^Your name\*?$/ }).fill('Ahmed Ali');
  await page.getByLabel('Email').fill(`slip-${run}@budget.test`);
  await page.getByLabel('Password').fill('Budget-Pass-1234');
  await page.getByRole('button', { name: 'Start my free trial' }).click();
  await page.getByRole('button', { name: 'Start my budget' }).click();
  await expect(page.getByText('Left to spend this month')).toBeVisible();

  // Without a slip: saves as before.
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  let dialog = page.getByRole('dialog');
  await dialog.getByLabel('Amount').fill('45');
  await dialog.getByRole('button', { name: 'Save' }).click();
  await expect(dialog).toBeHidden();

  // With a slip: More details → Slip or receipt (optional).
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  dialog = page.getByRole('dialog');
  await dialog.getByLabel('Amount').fill('1250');
  await dialog.getByRole('radio', { name: /Food & groceries/ }).click();
  await dialog.getByRole('button', { name: /More details/ }).click();
  await expect(dialog.getByText('Slip or receipt')).toBeVisible();
  await dialog.locator('#budget-slip').setInputFiles({ name: 'receipt.png', mimeType: 'image/png', buffer: PNG });
  await expect(dialog.getByText('receipt.png')).toBeVisible();
  await page.screenshot({ path: `${SHOTS}/budget-slip-add.png` });
  await dialog.getByRole('button', { name: 'Save' }).click();
  await expect(dialog).toBeHidden();

  // The record shows a paperclip; opening it shows the slip, which can be removed.
  const row = page.getByRole('button').filter({ hasText: /1,250\.00/ }).first();
  await expect(row.getByLabel('Slip kept')).toBeVisible();
  await row.click();
  dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('link', { name: 'View slip' })).toBeVisible();
  await page.screenshot({ path: `${SHOTS}/budget-slip-kept.png` });
  await dialog.getByRole('button', { name: 'Remove' }).click();
  await dialog.getByRole('button', { name: 'Save' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('button').filter({ hasText: /1,250\.00/ }).first().getByLabel('Slip kept')).toHaveCount(0);
});
