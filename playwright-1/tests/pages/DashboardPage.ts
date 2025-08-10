import { BasePage } from './BasePage';
import { Page } from '@playwright/test';

export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get dashboardTitle() {
    return this.container.locator('h1.dashboard-title');
  }

  async isLoaded() {
    await this.container.waitFor({ state: 'visible' });
    await this.dashboardTitle.waitFor({ state: 'visible' });
    await this.verifyPageTitle('Dashboard'); 
  }

  async visit() {
    await this.page.goto(process.env.BASE_URL + `/home/dashboard/dashboard.aspx`);

  } 
}