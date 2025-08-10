import { BasePage } from './BasePage';
import { Locator, Page } from '@playwright/test';
import { BaseUserDetailsSection } from './BaseUserDetailsPage';

export class PersonDetailsSection extends BaseUserDetailsSection {
  protected readonly sectionId = 'control';

  constructor(container: Locator, sectionId: string, index: number, base: BasePage) {
    super(container, sectionId, index, base);
  }
  
}

/**
 * Represents the New Account Roles page for creating a new account.
 */
export class NewAccountTrusteesPage extends BasePage {
  private activeIndex = 0;

  constructor(page: Page) {
    super(page);
  }

  setActive(index: number) {
    this.activeIndex = index;
  }
  
  get activeTrustee(): PersonDetailsSection {
    return new PersonDetailsSection(this.container, 'control', this.activeIndex, this);
  }

  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.locator('div.page-header h1').filter({ hasText: /^Trustees$/ }).waitFor({ state: 'visible' });
  }
}