import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('/');

const title = await page.locator('#main-title');
await expect(title).toHaveText('Automation Testing Practice WebSite for QA and Developers');
});
