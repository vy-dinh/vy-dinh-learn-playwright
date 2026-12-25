import { Locator, Page } from '@playwright/test';

export class MultiSelectPage {
  readonly page: Page;
  readonly fruits: Locator;
  readonly selectedFruits: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fruits = page.locator('#fruits');
    this.selectedFruits = this.fruits.locator('option:checked');
  }

  async goto() {
    await this.page.goto('https://output.jsbin.com/osebed/2');
  }

  /** Selects by the option's value attribute, e.g. "apple". */
  async selectFruits(values: string[]) {
    await this.fruits.selectOption(values);
  }
}
