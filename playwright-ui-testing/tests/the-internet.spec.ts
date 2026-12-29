import { test, expect } from '../fixtures/the-internet-fixture';

test('TC01: Form Authentication - Login successful with valid credentials', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  await expect(loginPage.flashMessage).toContainText('You logged into a secure area!');
});

test('TC02: Form Authentication - Login fail with invalid credentials', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('toms', 'SuperSecretPassword!');

  await expect(loginPage.flashMessage).toContainText('Your username is invalid!');
});

test('TC03: Checkboxes - Check to a box', async ({ checkboxesPage }) => {
  await checkboxesPage.goto();

  await checkboxesPage.checkbox1.check();
  await expect(checkboxesPage.checkbox1).toBeChecked();

  // Checkbox 2 đã được tick sẵn. Dùng check() để giữ nguyên, vì click() sẽ bỏ tick.
  await checkboxesPage.checkbox2.check();
  await expect(checkboxesPage.checkbox2).toBeChecked();
});

test('TC04: Dropdown - Select single option', async ({ dropdownPage }) => {
  await dropdownPage.goto();
  await dropdownPage.selectOption('Option 1');

  await expect(dropdownPage.selectedOption).toHaveText('Option 1');
});

// Test này đang fail vì trang jsbin dùng Cloudflare chặn browser tự động.
test('TC05: Dropdown - Select multiple options', async ({ multiSelectPage }) => {
  await multiSelectPage.goto();
  await multiSelectPage.selectAppleAndBanana();

  // Option được chọn thì thuộc tính "selected" bằng true
  await expect(multiSelectPage.appleOption).toHaveJSProperty('selected', true);
  await expect(multiSelectPage.bananaOption).toHaveJSProperty('selected', true);
});

test('TC06: Hyperlink - Status codes navigation', async ({ statusCodesPage }) => {
  await statusCodesPage.goto();

  await statusCodesPage.openStatusCode('200');
  await expect(statusCodesPage.content).toContainText('200 status code');
  await statusCodesPage.goBackToList();

  await statusCodesPage.openStatusCode('301');
  await expect(statusCodesPage.content).toContainText('301 status code');
  await statusCodesPage.goBackToList();

  await statusCodesPage.openStatusCode('404');
  await expect(statusCodesPage.content).toContainText('404 status code');
  await statusCodesPage.goBackToList();

  await statusCodesPage.openStatusCode('500');
  await expect(statusCodesPage.content).toContainText('500 status code');
  await statusCodesPage.goBackToList();
});

test('TC07: Upload a file', async ({ uploadPage }) => {
  await uploadPage.goto();
  await uploadPage.uploadFile('download/bb.txt');

  await expect(uploadPage.uploadedFiles).toContainText('bb.txt');
});
