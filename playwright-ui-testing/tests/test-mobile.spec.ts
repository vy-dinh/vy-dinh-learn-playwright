import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

// Runs only in the "mobile-test" project (iPhone 12), see playwright.config.ts.

test('Input field', { tag: ['@smoke', '@fields'] }, async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/');
  await page.locator('.sidebar-toggle').click();
  await page.getByText('Forms').click();
  await page.getByText('Form Layouts').click();

  const emailField = page.locator('nb-card', { hasText: 'Using the Grid' }).getByRole('textbox', { name: 'Email' });
  await emailField.fill('test@test.com');
  await expect(emailField, 'email field accepts typed text on mobile').toHaveValue('test@test.com');
});

test('Practice app fits the phone screen', { tag: '@smoke' }, async ({ page }) => {
  await page.goto(pathToFileURL(path.join(__dirname, '..', 'demo-app', 'index.html')).href);

  const hasHorizontalScroll = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(hasHorizontalScroll, 'page has no horizontal scroll at phone width').toBe(false);
  await expect(page.getByRole('heading', { name: 'Playwright Practice App' })).toBeVisible();
});
