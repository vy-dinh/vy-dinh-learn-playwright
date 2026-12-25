import { Locator, Page } from '@playwright/test';

export class StatusCodesPage {
  readonly page: Page;
  readonly content: Locator;
  readonly hereLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.content = page.locator('#content');
    this.hereLink = this.content.getByRole('link', { name: 'here' });
  }

  async goto() {
    await this.page.goto('https://the-internet.herokuapp.com/status_codes');
  }

  async openStatusCode(code: string) {
    await this.content.getByRole('link', { name: code, exact: true }).click();
  }

  async goBackToList() {
    await this.hereLink.click();
  }
}
