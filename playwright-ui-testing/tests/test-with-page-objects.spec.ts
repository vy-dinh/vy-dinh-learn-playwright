import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { PageManager } from '../page-objects/page-manager';

test.beforeEach(async ({ page }) => {
  await page.goto('https://playground.bondaracademy.com/');
});

test('Navigate to form layouts page', async ({ page }) => {
  const pom = new PageManager(page);

  await pom.navigateTo.formLayoutsPage();
  await expect(page, 'Form Layouts page is open').toHaveURL(/forms\/layouts/);

  await pom.navigateTo.datePickerPage();
  await expect(page, 'Datepicker page is open').toHaveURL(/forms\/datepicker/);

  await pom.navigateTo.toasterPage();
  await expect(page, 'Toastr page is open').toHaveURL(/modal-overlays\/toastr/);

  await pom.navigateTo.tooltipPage();
  await expect(page, 'Tooltip page is open').toHaveURL(/modal-overlays\/tooltip/);

  await pom.navigateTo.smartTablePage();
  await expect(page, 'Smart Table page is open').toHaveURL(/tables\/smart-table/);
});

test('Parametrized page object methods', async ({ page }) => {
  const pom = new PageManager(page);
  const randomFullName = faker.person.fullName();
  const randomEmail = faker.internet.email({ provider: 'test.com' });

  await pom.navigateTo.formLayoutsPage();
  await pom.formLayoutsPage.submitUsingTheGridForm('artem@test.com', 'Welcome!', 'Option 2');
  await expect(pom.formLayoutsPage.getUsingTheGridField('Email')).toHaveValue('artem@test.com');
  await expect(pom.formLayoutsPage.getUsingTheGridOption('Option 2'), 'chosen option is selected').toBeChecked();
  await page.screenshot({ path: 'screenshots/formLayoutsPage.png' });

  await pom.formLayoutsPage.submitInlineForm(randomFullName, randomEmail, true);
  await expect(pom.formLayoutsPage.getInlineField('Jane Doe')).toHaveValue(randomFullName);
  await expect(pom.formLayoutsPage.getInlineField('Email')).toHaveValue(randomEmail);
  await expect(pom.formLayoutsPage.getInlineRememberMe(), '"Remember me" is ticked').toBeChecked();

  await pom.navigateTo.datePickerPage();
  const commonDate = await pom.datepickerPage.selectCommonDatepickerDateFromToday(5);
  await expect(pom.datepickerPage.commonDatepickerInput, 'date 5 days ahead is filled').toHaveValue(commonDate);

  const dateRange = await pom.datepickerPage.selectDatePickerWithRangeFromToday(7, 20);
  await expect(pom.datepickerPage.rangeDatepickerInput, 'range from +7 to +20 days is filled').toHaveValue(dateRange);
});
