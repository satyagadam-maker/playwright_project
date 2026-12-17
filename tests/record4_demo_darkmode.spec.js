import { test, expect } from '@playwright/test';

test.use({
  colorScheme: 'dark'
});

test('test set default to dark mode', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  // Verify site theme
  await expect(page.locator('html')).toHaveAttribute(
    'data-theme',
    'dark'
  );
  await page.getByRole('button', { name: 'Switch between dark and light' }).click();
  // Verify light mode
  await expect(page.locator('html')).toHaveAttribute(
    'data-theme',
    'light'
  );
  await page.getByRole('button', { name: 'Switch between dark and light' }).click();
});