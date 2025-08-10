import { BasePage } from './BasePage';
import { expect, Page } from '@playwright/test';

export class NewAccountPasswordSetupPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async isLoaded() {
    await this.page.waitForLoadState('load');
    await expect(this.page.getByPlaceholder('Enter new password here')).toBeVisible();
  }

  async setPassword(password: string) {
    await this.page.getByPlaceholder('Enter new password here').fill(password);
    await this.page.getByPlaceholder('Confirm new password here').fill(password);
    await this.page.getByRole('button', { name: /Save/i }).click();
    await this.page.waitForLoadState();
  }
}
