import { BasePage } from './BasePage';
import { expect, Page } from '@playwright/test';
import { AccountTypes } from './constants';
import path from 'path';
import { BeneficiarySection, NonBindingBeneficiarySection, ReversionaryBeneficiarySection } from './forms/BeneficiarySection';

export class NewAccountBeneficiariesPage extends BasePage {
  private activeBeneficiariesIndex = '0';

  constructor(page: Page) {
    super(page);
  }

  setActiveBeneficiaries(index: string) {
    this.activeBeneficiariesIndex = index;
  }

  get activeBeneficiaries(): BeneficiarySection {
    return new BeneficiarySection(this.page, `control_${this.activeBeneficiariesIndex}`, this.activeBeneficiariesIndex);
  }

  get activeTrustBeneficiaries(): BeneficiarySection {
    return new BeneficiarySection(this.page, `control_${this.activeBeneficiariesIndex}`, this.activeBeneficiariesIndex);
  }

  get activeNonBindingBeneficiaries(): NonBindingBeneficiarySection {
    return new NonBindingBeneficiarySection(this.container.locator(`#B${this.activeBeneficiariesIndex}DataRow`), Number(this.activeBeneficiariesIndex), this);
  }

  get activeReversionaryBeneficiaries(): ReversionaryBeneficiarySection {
    return new ReversionaryBeneficiarySection(this.container.locator(`#reversionaryPanel`), Number(this.activeBeneficiariesIndex), this);
  }

  async isLoaded(accountType: AccountTypes) {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    const expectedHeading =
        accountType === AccountTypes.SUPER || accountType === AccountTypes.PENSION
          ? 'Beneficiaries'
          : 'Beneficiaries and other parties';
    await this.container.getByRole('heading', { name: expectedHeading }).waitFor({ state: 'visible' });
  }

  async selectBeneficiaryType(beneficiaryType: string){
    let beneficiaryLocator: string = '';
    if (beneficiaryType === 'Reversionary'){
      beneficiaryLocator = '#BeneficiaryTypeReversionary';
    } else if (beneficiaryType === 'BindingLapsing'){
      beneficiaryLocator = '#BeneficiaryTypeBindingLapsing';
    } else if (beneficiaryType === 'BindingNonLapsing'){
      beneficiaryLocator = '#BeneficiaryTypeBindingNonLapsing';
    } else if (beneficiaryType === 'Nonbinding'){
      beneficiaryLocator = '#BeneficiaryTypeNonbinding';
    } else { beneficiaryLocator = '#BeneficiaryTypeNoNomination';
    }

    await this.container.locator(`${beneficiaryLocator}`).locator('..').locator('span').click();
    await this.page.waitForLoadState();
  }

  get beneficiaryUploadFormUploadLocator() {
      return this.container.locator('#file-upload15');
    }
  
  async waitUploadBeneficiaryComplete(filePath: string, index: number) {
    const fileName = path.basename(filePath);
    await expect.soft(this.page.locator(`[id="15Row_${index}"] .text-limited`)).toHaveText(fileName);
    await this.page.locator(`#Document15_Id${index}ViewDiv i.fa-spinner`).waitFor({ state: 'hidden' });
  }

  async clickAddNewBeneficiaryButton() {
    await this.container.getByText('Add new beneficiary').click();
  }

}