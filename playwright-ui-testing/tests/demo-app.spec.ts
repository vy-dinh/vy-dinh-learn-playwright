import { test, expect } from '@playwright/test';
import * as path from 'path';
import { pathToFileURL } from 'url';

const DEMO_APP_URL = pathToFileURL(path.join(__dirname, '..', 'demo-app', 'index.html')).href;

test.beforeEach(async ({ page }) => {
  await page.goto(DEMO_APP_URL);
});

test.describe('Login form', () => {
  test('shows an error when fields are empty', { tag: '@smoke' }, async ({ page }) => {
    await page.getByTestId('login-submit').click();

    const message = page.getByTestId('login-message');
    await expect(message, 'empty form is rejected').toHaveText('Email and password are required.');
    await expect(message).toHaveClass(/error/);
  });

  test('rejects an invalid email', async ({ page }) => {
    await page.getByLabel('Email').fill('not-an-email');
    await page.getByLabel('Password').fill('secret123');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByTestId('login-message')).toHaveText('Please enter a valid email address.');
  });

  test('rejects a short password', async ({ page }) => {
    await page.getByLabel('Email').fill('tester@example.com');
    await page.getByLabel('Password').fill('123');
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByTestId('login-message')).toHaveText('Password must be at least 6 characters.');
  });

  test('welcomes a user with valid credentials', { tag: '@smoke' }, async ({ page }) => {
    await page.getByLabel('Email').fill('tester@example.com');
    await page.getByLabel('Password').fill('secret123');
    await page.getByTestId('login-remember').check();
    await page.getByRole('button', { name: 'Sign in' }).click();

    const message = page.getByTestId('login-message');
    await expect(message, 'valid login shows a welcome message').toHaveText('Welcome, tester@example.com!');
    await expect(message).toHaveClass(/success/);
    await expect(page.getByTestId('login-remember')).toBeChecked();
  });
});

test.describe('To-do list', () => {
  test('adds, completes and deletes tasks', async ({ page }) => {
    const input = page.getByTestId('todo-input');
    const items = page.getByTestId('todo-item');
    const counter = page.getByTestId('todo-counter');

    for (const task of ['Write test cases', 'Run regression', 'Log defects']) {
      await input.fill(task);
      await page.getByTestId('todo-add').click();
    }
    await expect(items, 'three tasks were added').toHaveCount(3);
    await expect(counter).toHaveText('3 task(s) left');

    await page.getByRole('checkbox', { name: 'Mark "Run regression" as done' }).check();
    await expect(counter, 'a completed task is not counted').toHaveText('2 task(s) left');

    await page.getByRole('button', { name: 'Delete "Log defects"' }).click();
    await expect(items).toHaveCount(2);
    await expect(items).toHaveText([/Write test cases/, /Run regression/]);
  });

  test('ignores an empty task', async ({ page }) => {
    await page.getByTestId('todo-input').fill('   ');
    await page.getByTestId('todo-add').click();

    await expect(page.getByTestId('todo-item')).toHaveCount(0);
  });
});

test.describe('Users table', () => {
  test('filters users by role', async ({ page }) => {
    const rows = page.getByTestId('user-table').locator('tbody tr');
    await expect(rows, 'all users are listed by default').toHaveCount(5);

    await page.getByTestId('user-filter').selectOption('tester');
    await expect(rows).toHaveCount(2);
    for (const row of await rows.all()) {
      await expect(row.locator('td').nth(1)).toHaveText('tester');
    }
  });
});
