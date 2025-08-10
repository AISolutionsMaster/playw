import { BasePage } from './BasePage';
import { expect, Page } from '@playwright/test';
import { AccountTypes } from './constants';

export class NewAccountPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get alertInfo() {
    return this.container.locator('.alert-info');
  }

  async validateAlertInfoScreenshot() {
    await this.validateElementScreenshot(this.alertInfo, 'new-account-alert-info.png')
  }

  async validateAlertInfoText(expectedText: string) {
    await expect.soft(this.alertInfo).toHaveText(expectedText);
  }

  async openAccount(accountType: AccountTypes) {
    console.log(`Attempting to open account for type: ${accountType}`);
    try {
      const section = this.container.locator('.panel-body', {
        has: this.page.locator('.row-stretch div .control-label', {
          hasText: new RegExp(`^\\s*${accountType}\\s*$`),
        }),
      });

      console.log(`Checking if section for ${accountType} is visible`);
      const sectionCount = await section.count();
      if (sectionCount === 0) {
        console.error(`Section for account type ${accountType} not found`);
        throw new Error(`Section for account type ${accountType} not found`);
      }
      await section.waitFor({ state: 'visible', timeout: 5000 });
      console.log(`Section for ${accountType} is visible`);

      const openAccountButton = section.locator('a.btn-primary', { hasText: 'Open account' });
      console.log(`Locating 'Open account' button for ${accountType}`);
      const buttonCount = await openAccountButton.count();
      if (buttonCount === 0) {
        console.error(`'Open account' button for ${accountType} not found`);
        throw new Error(`'Open account' button for ${accountType} not found`);
      }

      //console.log(`Scrolling investment section into view if needed`);
      // await this.investmentSection.scrollIntoViewIfNeeded();
      console.log(`Waiting for 'Open account' button to be visible`);
      await openAccountButton.waitFor({ state: 'visible', timeout: 5000 });
      console.log(`'Open account' button is visible`);

      console.log(`Clicking 'Open account' button for ${accountType}`);
      await openAccountButton.click();
      console.log(`Successfully clicked 'Open account' button for ${accountType}`);
    } catch (error) {
      console.error(`Failed to open account for ${accountType}: ${error}`);
      throw new Error(`Failed to open account for ${accountType}: ${error}`);
    }
  }

  async openAccountLocator(accountType: AccountTypes) {
    console.log(`Attempting to open account via locator for type: ${accountType}`);
    try {
      const section = this.container.locator('.panel-body', {
        has: this.page.locator('.row-stretch div .control-label', {
          hasText: new RegExp(`^\\s*${accountType}\\s*$`),
        }),
      });

      console.log(`Checking if section for ${accountType} is visible`);
      const sectionCount = await section.count();
      if (sectionCount === 0) {
        console.error(`Section for account type ${accountType} not found`);
        throw new Error(`Section for account type ${accountType} not found`);
      }
      await section.waitFor({ state: 'visible', timeout: 5000 });
      console.log(`Section for ${accountType} is visible`);

      const openAccountButton = section.locator('a.btn-primary', {
        hasText: 'Open account',
      });

      console.log(`Locating 'Open account' button for ${accountType}`);
      const buttonCount = await openAccountButton.count();
      if (buttonCount === 0) {
        console.error(`'Open account' button for ${accountType} not found`);
        throw new Error(`'Open account' button for ${accountType} not found`);
      }

      //console.log(`Scrolling investment section into view if needed`);
      // await this.investmentSection.scrollIntoViewIfNeeded();
      console.log(`Waiting for 'Open account' button to be visible`);
      await openAccountButton.waitFor({ state: 'visible', timeout: 5000 });
      console.log(`'Open account' button is visible`);

      console.log(`Clicking 'Open account' button for ${accountType}`);
      await openAccountButton.click();
      console.log(`Successfully clicked 'Open account' button for ${accountType}`);
    } catch (error) {
      console.error(`Failed to open account via locator for ${accountType}: ${error}`);
      throw new Error(`Failed to open account via locator for ${accountType}: ${error}`);
    }
  }

  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.container.getByRole('heading', { name: 'Create new account' }).waitFor({ state: 'visible' });
  }
}