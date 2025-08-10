import { BasePage } from './BasePage';
import { expect, Page } from '@playwright/test';
import { FirstPaymentMonthHalfYearlyOptions, FirstPaymentMonthOptions, FirstPaymentMonthQuaterlyOptions, FirstPaymentMonthYearlyOptions } from './constants';

/**
 * Represents the New Account Roles page for creating a new account.
 */
export class NewAccountPensionDetailsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.container.getByRole('heading', { name: 'Pension details' }).waitFor({ state: 'visible' });
  }

  get paymentAmountRadioDollarLocator() {
    return this.container.locator('#PaymentAmountRadioDollar').locator('..').locator('span');
  }

  get paymentAmountLocator() {
    return this.container.locator('#PaymentAmount');
  }

  get paymentAmountErrorLocator() {
    return this.container.locator('#PaymentAmountErrorMessage');
  }

  async validatePaymentAmountError() {
    await this.paymentAmountErrorLocator.waitFor({ state: 'visible' });
    await expect.soft(this.paymentAmountErrorLocator).toHaveText('Please enter only numeric and the following characters: , .');
  }

  async enterPaymentAmount(amount: string) {
    await this.paymentAmountLocator.fill('');
    await this.paymentAmountLocator.pressSequentially(amount);
  }

}