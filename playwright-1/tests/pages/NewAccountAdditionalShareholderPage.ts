import { BasePage } from './BasePage';
import { Locator, Page } from '@playwright/test';
import { BaseUserDetailsSection } from './BaseUserDetailsPage';

export class ShareholderDetailsSection extends BaseUserDetailsSection {
  constructor(container: Locator, sectionId: string, index: number, base: BasePage) {
    super(container, sectionId, index, base);
  }

}

export class NewAccountAdditionalShareholderPage extends BasePage {
  private activeShareholderIndex = 0;

  /**
   * @param page - The Playwright page instance.
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Sets the active person section by index.
   * @param index - The index of the person section to set as active.
   */
  setActiveShareholder(index: number) {
    this.activeShareholderIndex = index;
  }

  get activeShareholder(): ShareholderDetailsSection {
    return new ShareholderDetailsSection(this.container, 'control', this.activeShareholderIndex, this);
  }

  get addNewShareholderButton() {
    return this.container.locator('div.panel-heading.panel-heading-highlight div').getByText('Add new shareholder');
  }

  async selectAddNewShareholderButton(){
    await this.addNewShareholderButton.click();
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('domcontentloaded'); 
  }  

  async isLoaded(): Promise<void> {
    await this.page.waitForLoadState();
    await this.page.waitForLoadState('networkidle');
    await this.container.getByRole('heading', {
      name: 'Additional shareholders (other than directors)',
      level: 1,
    }).waitFor({ state: 'visible' });
  }
}