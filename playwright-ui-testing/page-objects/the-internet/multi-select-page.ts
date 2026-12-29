import { Locator, Page } from '@playwright/test';

export class MultiSelectPage {
  readonly page: Page;
  readonly fruits: Locator;
  readonly appleOption: Locator;
  readonly bananaOption: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fruits = page.locator('#fruits');
    this.appleOption = page.locator('#fruits option[value="apple"]');
    this.bananaOption = page.locator('#fruits option[value="banana"]');
  }

  async goto() {
    await this.page.goto('https://output.jsbin.com/osebed/2');
  }

  async selectAppleAndBanana() {
    await this.fruits.selectOption(['apple', 'banana']);
  }
}
