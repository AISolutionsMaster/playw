import { BasePage } from './BasePage';
import { expect, Locator, Page } from '@playwright/test';
import { CompanyRegistered, CompanyTypes, CompanyVerificationMethods } from './constants';
import { BaseSection } from './forms/BaseSection';

export class CompanyDetailsSection extends BaseSection {

  /**
   * @param container - The parent locator containing the company details section.
   */
  constructor(private container: Locator, private base: BasePage) {
    super(container.locator(`.panel-body`), '');
  }

  validateSectionScreenshot() {
    return this.base.validateElementScreenshot(this.section,'new-account-details-company-details-section.png')
  }
}

export class NewAccountCorporateTrusteePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.container.getByRole('heading', { name: 'Corporate trustee' }).waitFor({ state: 'visible' });
  }

  get corporateTrustee(): CompanyDetailsSection {
    return new CompanyDetailsSection(this.container, this);
  }

}