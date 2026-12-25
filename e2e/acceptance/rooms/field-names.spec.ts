import { expect, test } from '@playwright/test';

test('the filter fields have names for assistive technology', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('people-input')).toHaveAccessibleName('Number of people');
  for (const [kind, name] of [['screen', 'Screen'], ['whiteboard', 'Whiteboard'], ['video', 'Video conferencing']]) {
    await expect(page.getByTestId(`equipment-${kind}`)).toHaveRole('checkbox');
    await expect(page.getByTestId(`equipment-${kind}`)).toHaveAccessibleName(name);
  }
  await expect(page.getByTestId('filter-apply')).toHaveRole('button');
  await expect(page.getByTestId('filter-apply')).toHaveAccessibleName('Show rooms');
});
