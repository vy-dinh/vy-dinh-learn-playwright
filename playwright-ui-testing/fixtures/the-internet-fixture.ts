import { test as base } from '@playwright/test';
import { LoginPage } from '../page-objects/the-internet/login-page';
import { CheckboxesPage } from '../page-objects/the-internet/checkboxes-page';
import { DropdownPage } from '../page-objects/the-internet/dropdown-page';
import { MultiSelectPage } from '../page-objects/the-internet/multi-select-page';
import { StatusCodesPage } from '../page-objects/the-internet/status-codes-page';
import { UploadPage } from '../page-objects/the-internet/upload-page';

// Fixture giúp tạo sẵn các page, để trong test không phải viết "new LoginPage(page)" nhiều lần.

// Bước 1: khai báo tên và kiểu của từng page
type Pages = {
  loginPage: LoginPage;
  checkboxesPage: CheckboxesPage;
  dropdownPage: DropdownPage;
  multiSelectPage: MultiSelectPage;
  statusCodesPage: StatusCodesPage;
  uploadPage: UploadPage;
};

// Bước 2: tạo từng page, rồi dùng use() để đưa page đó cho test
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  checkboxesPage: async ({ page }, use) => {
    await use(new CheckboxesPage(page));
  },
  dropdownPage: async ({ page }, use) => {
    await use(new DropdownPage(page));
  },
  multiSelectPage: async ({ page }, use) => {
    await use(new MultiSelectPage(page));
  },
  statusCodesPage: async ({ page }, use) => {
    await use(new StatusCodesPage(page));
  },
  uploadPage: async ({ page }, use) => {
    await use(new UploadPage(page));
  },
});

// Bước 3: export expect để file test chỉ cần import từ một chỗ
export { expect } from '@playwright/test';
