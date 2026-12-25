import { Locator, Page } from '@playwright/test';

export class DropdownPage {
  readonly page: Page;
  readonly dropdown: Locator;
  readonly selectedOption: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dropdown = page.locator('#dropdown');
    this.selectedOption = this.dropdown.locator('option:checked');
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/dropdown');
  }

  async selectOption(label: string) {
    await this.dropdown.selectOption({ label });
  }
}
