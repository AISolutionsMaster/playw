import { BasePage } from './BasePage';
import { expect, Locator, Page } from '@playwright/test';

export class SuperFundDetailsSection {
  protected readonly sectionId = 'DataRow';
  section: Locator;
  index: number;

  constructor(container: Locator, index: number, private base: BasePage) {
    this.section = container;
    this.index = index;
  }

  get superFundNameLocator() {
    return this.section.locator(`#F${this.index}SuperFundName`);
  }

  get superFundNameMessageLocator() {
    return this.section.locator(`#F${this.index}SuperFundNameErrorMessage`);
  }
  async verifySuperFundNameErrorMessage() {
    await expect.soft(this.superFundNameMessageLocator).toHaveText("Please enter only alphanumeric characters.");
  }
  async enterSuperFundName(name: string) {
    await this.superFundNameLocator.fill('');
    await this.superFundNameLocator.pressSequentially(name);
  }

  get sourceFundMemberNumberLocator() {
    return this.section.locator(`#F${this.index}SourceFundMemberNumber`);
  }

  get sourceFundMemberNumberErrorMessageLocator() {
    return this.section.locator(`#F${this.index}SourceFundMemberNumberErrorMessage`);
  }
  async verifySourceFundMemberNumberErrorMessage() {
    await expect.soft(this.sourceFundMemberNumberErrorMessageLocator).toHaveText("Please enter only alphanumeric characters.");
  }
  async enterSourceFundMemberNumber(name: string) {
    await this.sourceFundMemberNumberLocator.fill('');
    await this.sourceFundMemberNumberLocator.pressSequentially(name);
  }

  get USILocator() {
    return this.section.locator(`#F${this.index}USI`);
  }

  get USIErrorMessageLocator() {
    return this.section.locator(`#F${this.index}USIErrorMessage`);
  }

  async verifyUSIErrorMessage() {
    await expect.soft(this.USIErrorMessageLocator).toHaveText("Please enter only alphanumeric characters.");
  }

  async enterUSI(name: string) {
    await this.USILocator.fill('');
    await this.USILocator.pressSequentially(name);
  }

  get amountToRolloverLocator() {
    return this.section.locator(`#F${this.index}AmountToRollover`);
  }

  get amountToRolloverErrorMessageLocator() {
    return this.section.locator(`#F${this.index}AmountToRolloverErrorMessage`);
  }

  async verifyAmountToRolloverErrorMessage() {
    await expect.soft(this.amountToRolloverErrorMessageLocator).toHaveText("Please enter only alphanumeric characters.");
  }
  
  async enterAmountToRollover(name: string) {
    await this.amountToRolloverLocator.fill('');
    await this.amountToRolloverLocator.pressSequentially(name);
  }

  get isRolloverFullBalanceLocator() {
    return this.section.locator(`#F${this.index}IsRolloverFullBalance`);
  }
}

export class NewAccountRolloverDetailsPage extends BasePage {
  private activeSuperFundIndex = 0;
  constructor(page: Page) {
    super(page);
  }

  setActiveSuperFund(index: number) {
      this.activeSuperFundIndex = index;
  }

  get activeSuperFund(): SuperFundDetailsSection {
    return new SuperFundDetailsSection(this.container, this.activeSuperFundIndex, this);
  }

  async isLoaded(): Promise<void> {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.container.getByRole('heading', { name: 'Rollover details' }).waitFor({ state: 'visible' });
  }

  get addNewSuperFundLocator() {
    return this.container.locator('#addNewSuperFundDiv button');
  }

  async checkAddNewSuperFund() {
    await this.addNewSuperFundLocator.click();
    await this.getPage().waitForLoadState();
  }
}