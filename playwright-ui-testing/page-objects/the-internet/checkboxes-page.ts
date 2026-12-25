import { Locator, Page } from '@playwright/test';

export class CheckboxesPage {
  readonly page: Page;
  readonly checkbox1: Locator;
  readonly checkbox2: Locator;

  constructor(page: Page) {
    this.page = page;
    // The checkboxes have no label or id, so they are located by position.
    const checkboxes = page.locator('#checkboxes').getByRole('checkbox');
    this.checkbox1 = checkboxes.nth(0);
    this.checkbox2 = checkboxes.nth(1);
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/checkboxes');
  }
}
