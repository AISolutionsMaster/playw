import { BasePage } from './BasePage';
import { expect, Page } from '@playwright/test';

export class NewAccountRolesPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get accountAuthorityOptions() {
    return this.container.locator('input#accountAuthority');
  }

  async selectAccountAuthority(optionText: 'Any one' | 'All') {
    const dropdownContainer = this.page.locator('.form-group-vertical', { hasText: 'Account authority' });
    const dropdownButton = dropdownContainer.locator('.dropdown-tertiary button');
    const dropdownMenu = dropdownContainer.locator('.menu');
    const desiredOption = dropdownMenu.locator('li >> text=' + optionText);
  
    await dropdownButton.click();
  
    await dropdownMenu.waitFor({ state: 'visible' });
  
    await desiredOption.click();
  }
  

  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.container.getByRole('heading', { name: 'Roles' }).waitFor({ state: 'visible' });
  }
}