import { expect, type Page, type Locator } from '@playwright/test';
import { BasePage } from '../BasePage';
import { BaseSection } from './BaseSection';

export class BeneficiarySection extends BaseSection {
  private readonly page: Page;

  constructor(page: Page, panelId: string = 'control_0', index: string = '') {
    super(page.locator(`#${panelId}`), index);
    this.page = page;
  }

  async clickAddNewBeneficiaryButton() {
    await this.section.getByText('Add new beneficiary').click();
  }
}

export class NonBindingBeneficiarySection extends BaseSection {
  constructor(section: Locator, index: number, private base: BasePage) {
    super(section, index);
  }

  allocationPercentageLocator(beneficiaryNumber: number): Locator {
    return this.base.container.locator(`#B${beneficiaryNumber}AllocationPercentage`);
  }

  allocationPercentageErrorMessageLocator(beneficiaryNumber: number): Locator {
    return this.base.container.locator(`#B${beneficiaryNumber}AllocationPercentageErrorMessage`);
  }

  async verifyAllocationPercentageErrorMessage(beneficiaryNumber: number): Promise<void> {
    await expect.soft(this.allocationPercentageErrorMessageLocator(beneficiaryNumber)).toHaveText('Please enter only numeric and the following characters: , .');
  }

  async enterAllocationPercentage(beneficiaryNumber: number, percentage: string): Promise<void> {
    await this.allocationPercentageLocator(beneficiaryNumber).fill('');
    await this.allocationPercentageLocator(beneficiaryNumber).pressSequentially(percentage);
  }

  async clickAddNewBeneficiaryButton(): Promise<void> {
    await this.base.container.locator('#nonBindingPanel').getByRole('button', { name: 'Add another beneficiary' }).click();
    await this.base.getPage().waitForLoadState();
  }
}

export class ReversionaryBeneficiarySection extends BaseSection {
  constructor(section: Locator, index: number, base: BasePage) {
    super(section, index);
  }
}