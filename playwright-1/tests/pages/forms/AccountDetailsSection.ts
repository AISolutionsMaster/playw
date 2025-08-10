import { expect, Locator } from "@playwright/test";
import { BaseUserDetailsSection } from "../BaseUserDetailsPage";
import { BasePage } from "../BasePage";
import { BaseSection } from "./BaseSection";

export class PersonDetailsSection extends BaseUserDetailsSection {
  protected readonly sectionId = 'control';

  constructor(container: Locator, sectionId: string, index: number, base: BasePage) {
    super(container, sectionId, index, base);
  }

}
  
export class TrusteeDetailsSection extends BaseSection{
  constructor(private container: Locator, private base: BasePage) {
    super(container.locator('.panel-body'), '');
  }

  async validateSection() {
    await expect.soft(this.section).toBeVisible();
    await expect.soft(this.section.locator('#trustType')).toBeVisible();
  }

  validateSectionScreenshot() {
    return this.base.validateElementScreenshot(this.section,'new-account-details-trustee-details-section.png')
  }

}
  
export class CompanyDetailsSection extends BaseSection{
  constructor(private container: Locator, private base: BasePage) {
    super(container.locator('.panel-body'), '');
  }

  validateSectionScreenshot() {
    return this.base.validateElementScreenshot(this.section,'new-account-details-company-details-section.png')
  }
}
  
export class SMSFDetailsSection extends BaseSection{
  constructor(private container: Locator, private base: BasePage) {
    super(container.locator('.panel-body'), '');
  }

  validateSectionScreenshot() {
    return this.base.validateElementScreenshot(this.section,'new-account-details-SMSF-details-section.png')
  }

}