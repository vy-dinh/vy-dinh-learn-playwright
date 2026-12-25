import path from 'path';
import { test, expect } from '../fixtures/the-internet-fixture';

test('TC01: Form Authentication - Login successful with valid credentials', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  await expect(page).toHaveURL(/\/secure$/);
  await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
});

test('TC02: Form Authentication - Login fail with invalid credentials', async ({ page, loginPage }) => {
  await loginPage.goto();
  await loginPage.login('toms', 'SuperSecretPassword!');

  await expect(loginPage.flashMessage).toContainText('Your username is invalid!');
  await expect(page).toHaveURL(/\/login$/);
});

test('TC03: Checkboxes - Check to a box', async ({ checkboxesPage }) => {
  await checkboxesPage.goto();

  await checkboxesPage.checkbox1.check();
  await expect(checkboxesPage.checkbox1).toBeChecked();

  // Checkbox 2 is ticked by default; check() leaves it ticked, click() would untick it.
  await checkboxesPage.checkbox2.check();
  await expect(checkboxesPage.checkbox2).toBeChecked();
});

test('TC04: Dropdown - Select single option', async ({ dropdownPage }) => {
  await dropdownPage.goto();
  await dropdownPage.selectOption('Option 1');

  await expect(dropdownPage.selectedOption).toHaveText('Option 1');
});

test('TC05: Dropdown - Select multiple options', async ({ multiSelectPage }) => {
  await multiSelectPage.goto();
  await multiSelectPage.selectFruits(['apple', 'banana']);

  await expect(multiSelectPage.selectedFruits).toHaveCount(2);
  await expect(multiSelectPage.selectedFruits.filter({ hasText: 'Apple' })).toHaveCount(1);
  await expect(multiSelectPage.selectedFruits.filter({ hasText: 'Banana' })).toHaveCount(1);
});

test('TC06: Hyperlink - Status codes navigation', async ({ page, statusCodesPage }) => {
  await statusCodesPage.goto();

  for (const code of ['200', '301', '404', '500']) {
    await test.step(`Open status code ${code} and go back`, async () => {
      await statusCodesPage.openStatusCode(code);
      await expect(page).toHaveURL(new RegExp(`/status_codes/${code}$`));
      await expect(statusCodesPage.content).toContainText(`This page returned a ${code} status code.`);

      await statusCodesPage.goBackToList();
      await expect(page).toHaveURL(/\/status_codes$/);
    });
  }
});

test('TC07: Upload a file', async ({ uploadPage }) => {
  await uploadPage.goto();
  await uploadPage.uploadFile(path.join(__dirname, '../download/bb.txt'));

  await expect(uploadPage.uploadedFiles).toContainText('bb.txt');
});
