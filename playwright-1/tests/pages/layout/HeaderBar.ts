import { expect, Locator, Page } from '@playwright/test';

export class HeaderBar {
  readonly container: Locator;
  constructor(private readonly page: Page) {
    this.container = page.locator('div.site-header-container');
  }

  async createNew(optionText: string): Promise<void> {
    const dropdownButton = this.container.locator('.dropdown-primary .btn-primary');
    const dropdownMenu = this.container.locator('.dropdown-primary .menu');
  
    // Click the button to open the dropdown
    await dropdownButton.click();
  
    // Wait for the dropdown to become visible
    await dropdownMenu.waitFor({ state: 'visible' });
  
    // Locate and click the menu item
    const optionLocator = dropdownMenu.locator(`a.menu-item:has-text("${optionText}")`);
    if (await optionLocator.count() === 0) {
      throw new Error(`Option "${optionText}" not found in Create New dropdown`);
    }
  
    await optionLocator.first().click();
  }
  

  get pageTitle(): Locator {
    return this.container.locator('#levelTwoMenu');
  }
  get logoutButton(){
    return this.container.locator('div.login-out');
  }

  async verifyPageTitle(title: string) {
    await this.container.locator('#levelTwoMenu').waitFor({ state: 'visible' });
    const pageTitle = await this.pageTitle.textContent();
    expect.soft(pageTitle).toBe(title);
  }

  async logout() {
    await this.logoutButton.click();
  }

}
