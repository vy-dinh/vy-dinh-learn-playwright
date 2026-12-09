import { Locator, Page } from '@playwright/test';

export class FormLayoutsPage {
  readonly page: Page;
  readonly usingTheGridForm: Locator;
  readonly inlineForm: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usingTheGridForm = page.locator('nb-card', { hasText: 'Using the Grid' });
    this.inlineForm = page.locator('nb-card', { hasText: 'Inline form' });
  }

  /**
   * Fills and submits the "Using the Grid" form.
   * @param email - valid email for the test user
   * @param password - password for the test user
   * @param optionText - radio option to select, e.g. "Option 1"
   */
  async submitUsingTheGridForm(email: string, password: string, optionText: string) {
    await this.usingTheGridForm.getByRole('textbox', { name: 'Email' }).fill(email);
    await this.usingTheGridForm.getByRole('textbox', { name: 'Password' }).fill(password);
    await this.usingTheGridForm.getByRole('radio', { name: optionText }).check({ force: true });
    await this.usingTheGridForm.getByRole('button').click();
  }

  /**
   * Fills and submits the "Inline form".
   * @param name - first and last name
   * @param email - valid email for the test user
   * @param rememberMe - whether to tick "Remember me"
   */
  async submitInlineForm(name: string, email: string, rememberMe: boolean) {
    await this.inlineForm.getByRole('textbox', { name: 'Jane Doe' }).fill(name);
    await this.inlineForm.getByRole('textbox', { name: 'Email' }).fill(email);
    if (rememberMe) {
      await this.inlineForm.getByRole('checkbox').check({ force: true });
    }
    await this.inlineForm.getByRole('button').click();
  }

  getUsingTheGridField(name: 'Email' | 'Password'): Locator {
    return this.usingTheGridForm.getByRole('textbox', { name });
  }

  getUsingTheGridOption(optionText: string): Locator {
    return this.usingTheGridForm.getByRole('radio', { name: optionText });
  }

  getInlineField(name: 'Jane Doe' | 'Email'): Locator {
    return this.inlineForm.getByRole('textbox', { name });
  }

  getInlineRememberMe(): Locator {
    return this.inlineForm.getByRole('checkbox');
  }
}
