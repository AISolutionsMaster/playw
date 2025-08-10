import { BasePage } from './BasePage';
import { Page, expect } from '@playwright/test';
import { AccountStatusOptions } from './constants';

export class SearchPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
  
  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.accountSearchTab.waitFor({ state: 'visible' });
    await this.verifyPageTitle('Search'); 
  }
    
  get accountSearchTab() {
    return this.container.locator('#Menu3_accountsearch');
  }

  get accountNameInput() {
    return this.container.locator('#accountname');
  }

  get accountIDInput() {
    return this.container.locator('#ClAccountID');
  }

  get externalAccountIDInput() {
    return this.container.locator('#ExternalAccountNumber');
  }

  get accountTypeSelect() {
    return this.container.locator('#accounttype');
  }

  get dealerGroupSelect() {
    return this.container.locator('#NetworkSelect');
  }

  get practiceSelect() {
    return this.container.locator('#searchcompany');
  }

  get adviserSelect() {
    return this.container.locator('#Advisorcode');
  }

  get accountStatusSelect() {
    return this.container.locator('#accountstatus');
  }

  get searchButton() {
    return this.container.locator('button[type="submit"]');
  }

  async clickSearchButton() {
    await this.searchButton.click();
  }

  async verifyAccountStatusOptions() {
    await expect.soft(this.accountStatusSelect.locator('option')).toHaveText(Object.values(AccountStatusOptions));
  }
}