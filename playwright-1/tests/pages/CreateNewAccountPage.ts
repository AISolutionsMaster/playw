import { BasePage } from './BasePage';
import { Page } from '@playwright/test';

export class CreateNewAccountPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get pageHeading() {
    return this.container.getByRole('heading', { name: 'Create new account' });
  }

  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.container.waitFor({ state: 'visible' });
    await this.pageHeading.waitFor({ state: 'visible' });
  }

  async visit() {
    await this.page.goto(process.env.BASE_URL + `/ClientBase/NewAccounts/ProductPurchase.aspx`);
  }
}