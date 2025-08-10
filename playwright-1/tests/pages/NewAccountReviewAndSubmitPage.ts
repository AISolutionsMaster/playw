import { BasePage } from './BasePage';
import { expect, Page } from '@playwright/test';

export class NewAccountReviewAndSubmitPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.container.getByRole('heading', { name: 'Review and submit' }).waitFor({ state: 'visible' });
  }

  async clickArrowButtonByText(labelText: string) {
    const button = this.container.locator('div.panel-heading').filter({ has: this.getPage().locator('h4', { hasText: labelText }) }).locator('a.btn-arrow').first();
    const count = await button.count();
    if (count === 0) {
      throw new Error(`No arrow button found for text "${labelText}"`);
    }
    if (count > 1) {
      console.warn(`Multiple (${count}) arrow buttons found for text "${labelText}". Clicking the first one. Consider adding more context to the locator.`);
    }
  
    await expect.soft(button).toBeVisible();
    await expect.soft(button).toBeEnabled();
    
    await button.click();
  }
  
}