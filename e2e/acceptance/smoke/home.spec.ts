import { expect, test } from '@playwright/test';

test('the home page opens', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('app-title')).toBeVisible();
});
