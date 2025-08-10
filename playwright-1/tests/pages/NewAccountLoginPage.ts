import { BasePage } from './BasePage';
import { expect, Page } from '@playwright/test';

export class NewAccountLoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async isLoaded() {
    await this.page.waitForLoadState();
    await this.page.waitForLoadState('networkidle');
    
    await expect(this.page.locator('#txtusername')).toBeVisible();
  }

  async login(username: string, password: string) {
    await this.page.locator('#txtusername').fill(username);
    await this.page.locator('#txtpassword').fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
    await this.page.waitForLoadState();
  }
}
