import { expect, test } from '@playwright/test';

const SHOTS = 'e2e/screenshots';

/** Gravity Budget reminders: settings in My budget, and a spending-limit reminder that appears in the bell at once. */
test('budget: reminders settings and a limit reminder in the bell', async ({ page }) => {
  test.setTimeout(90_000);
  await page.setViewportSize({ width: 390, height: 844 });
  const run = Date.now().toString(36);
  await page.goto('/budget/register');
  await page.getByRole('textbox', { name: /^Your name\*?$/ }).fill('Ahmed Ali');
  await page.getByLabel('Email').fill(`remind-${run}@budget.test`);
  await page.getByLabel('Password').fill('Budget-Pass-1234');
  await page.getByRole('button', { name: 'Start my free trial' }).click();
  await page.getByLabel('Monthly limit for Food & groceries').fill('1000');
  await page.getByRole('button', { name: 'Start my budget' }).click();
  await expect(page.getByText('Left to spend this month')).toBeVisible();

  // My budget → Reminders: everything on; choose the salary day and turn the weekly summary off.
  await page.getByRole('link', { name: 'My budget' }).last().click();
  await expect(page.getByRole('heading', { name: '🔔 Reminders' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Turn on phone notifications' })).toBeVisible();
  const weekly = page.getByRole('switch', { name: /Weekly summary/ });
  await expect(weekly).toHaveAttribute('aria-checked', 'true');
  await weekly.click();
  await expect(page.getByText('Reminders saved').first()).toBeVisible();
  await page.getByLabel('My salary comes on day').selectOption('28');
  await page.getByRole('heading', { name: '🔔 Reminders' }).scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${SHOTS}/budget-reminders.png`, fullPage: true });
  await page.reload();
  await expect(page.getByRole('switch', { name: /Weekly summary/ })).toHaveAttribute('aria-checked', 'false');
  await expect(page.getByLabel('My salary comes on day')).toHaveValue('28');

  // Spending reaches 85% of the food limit: the reminder is in the bell right away.
  await page.goto('/');
  await page.getByRole('button', { name: 'Add', exact: true }).click();
  const add = page.getByRole('dialog');
  await add.getByLabel('Amount').fill('850');
  await add.getByRole('radio', { name: /Food & groceries/ }).click();
  await add.getByRole('button', { name: 'Save' }).click();
  await expect(add).toBeHidden();
  await page.reload();
  await page.getByRole('button', { name: 'Notifications' }).click();
  await expect(page.getByText(/You have used 85% of Food & groceries\. .*150\.00 left this month\./)).toBeVisible();
  await page.screenshot({ path: `${SHOTS}/budget-reminder-bell.png` });
});
