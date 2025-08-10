import { BasePage } from './BasePage';
import { expect, Page } from '@playwright/test';
import { ReferenceDateDay, ReferenceDateDayOptions, ReferenceDateMonthOptions, TypeOfService } from './constants';

/**
 * Represents the New Account Roles page for creating a new account.
 */
export class NewAccountInvestmentsAndFeesPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.container.getByRole('heading', { name: 'Investments & fees' }).waitFor({ state: 'visible' });
  }

  get referenceDateDayDropdown() {
    return this.container.locator('#anniversaryDateDayDropdown');
  }

  async verifyReferenceDateDayDropdown() {
    await expect.soft(this.referenceDateDayDropdown.locator('option')).toHaveText(Object.values(ReferenceDateDayOptions));
  }


  async selectReferenceDateDayDropdown(day: ReferenceDateDay) {
    await this.referenceDateDayDropdown.selectOption(day);
  }

  get errorTextLocator() {
    return this.container.locator(`#ErrorText`);
  }


  // get 
  // await this.page.getByText('Cash management plan').click();



  async verifyErrorText(expectedValue: string) {
    await expect.soft(this.errorTextLocator).toHaveText(expectedValue);
  }

  get referenceDateMonthLocator() {
    return this.container.locator('#anniversaryDateMonthDropdown');
  }

  get buttonSelectAmount() {
    return this.container.locator('#selectamount');
  }

  get buttonSelectPercent() {
    return this.container.locator('#selectpercentage');
  }
  get cashAmountLocator() {
    return this.container.locator('#newCashAmount');
  }
  get autoAmountLocator() {
    return this.container.locator('#newAutoAmount');
  }

  get cashAmountRateLocator() {
    return this.container.locator('#newCashRate');
  }
  get autoAmountRateLocator() {
    return this.container.locator('#newAutoRate');
  }

  async enterCashAmount(value: string) {
    await this.cashAmountLocator.fill('');
    await this.cashAmountLocator.pressSequentially(value);
  }

  async enterAutoAmount(value: string) {
    await this.autoAmountLocator.fill('');
    await this.autoAmountLocator.pressSequentially(value);
  }

  async enterCashAmountRate(value: string) {
    await this.cashAmountRateLocator.fill('');
    await this.cashAmountRateLocator.pressSequentially(value);
  }

  async enterAutoAmountRate(value: string) {
    await this.autoAmountRateLocator.fill('');
    await this.autoAmountRateLocator.pressSequentially(value);
  }

  async verifyReferenceDateMonthDropdown() {
    await expect.soft(this.referenceDateMonthLocator.locator('option')).toHaveText(Object.values(ReferenceDateMonthOptions));
  }

  async selectReferenceDateMonthDropdown(Month: keyof typeof ReferenceDateMonthOptions) {
    await this.referenceDateMonthLocator.selectOption(ReferenceDateMonthOptions[Month]);
  }

  get nextReferenceDateText() {
    return this.container.locator('span#AnniversaryDateText');
  }

  async verifyNextReferenceDateText(text: string) {
    await expect.soft(this.nextReferenceDateText).toHaveText(text);
  }

  get renewalPeriodEndDateText() {
    return this.container.locator('span#RenewalPeriodEndDateText');
  }

  async verifyRenewalPeriodEndDateText(text: string) {
    await expect.soft(this.renewalPeriodEndDateText).toHaveText(text);
  }

  get consentExpiryDateText() {
    return this.container.locator('span#ConsentExpiryDateText');
  }

  async verifyConsentExpiryDateText(text: string) {
    await expect.soft(this.consentExpiryDateText).toHaveText(text);
  }

  get SDAInitialFeeValue() {
    return this.container.locator('#SDAInitialFeeValue');
  }

  get SDAInitialFeeValueErrorMessage() {
    return this.container.locator('#SDAInitialFeeValueErrorMessage');
  }

  async verifySDAInitialFeeValueErrorMessage(expectedValue: string) {
    await expect.soft(this.SDAInitialFeeValueErrorMessage).toHaveText(expectedValue);
  }

  async enterSDAInitialFeeValue(value: string) {
    await this.SDAInitialFeeValue.fill('');
    await this.SDAInitialFeeValue.pressSequentially(value);
  }

  async verifySDAInitialFeeValue(expectedValue: string) {
    await this.SDAInitialFeeValue.click();
    const actualValue = await this.getSDAInitialFeeValue();
    expect.soft(actualValue).toBe(expectedValue);
  }

  async getSDAInitialFeeValue() {
    return await this.SDAInitialFeeValue.inputValue();
  }

  get SDAInitialFeeGSTValue() {
    return this.container.locator('#SDAInitialFeeGSTValue');
  }

  get SDAInitialFeeGSTValueErrorMessage() {
    return this.container.locator('#SDAInitialFeeGSTValueErrorMessage');
  }

  async verifySDAInitialFeeGSTValueErrorMessage(expectedValue: string) {
    await expect.soft(this.SDAInitialFeeGSTValueErrorMessage).toHaveText(expectedValue);
  }

  async enterSDAInitialFeeGSTValue(value: string) {
    await this.SDAInitialFeeGSTValue.fill('');
    await this.SDAInitialFeeGSTValue.pressSequentially(value);
  }

  async verifySDAInitialFeeGSTValue(expectedValue: string) {
    await this.SDAInitialFeeGSTValue.click();
    const actualValue = await this.getSDAInitialFeeGSTValue();
    expect.soft(actualValue).toBe(expectedValue);
  }

  async getSDAInitialFeeGSTValue() {
    return await this.SDAInitialFeeGSTValue.inputValue();
  }

  get SDAOngoingFeeValue() {
    return this.container.locator('#SDAOngoingFeeValue');
  }

  get SDAOngoingFeeValueErrorMessage() {
    return this.container.locator('#SDAOngoingFeeValueErrorMessage');
  }

  async verifySDAOngoingFeeValueErrorMessage(expectedValue: string) {
    await expect.soft(this.SDAOngoingFeeValueErrorMessage).toHaveText(expectedValue);
  }

  async enterSDAOngoingFeeValue(value: string) {
    await this.SDAOngoingFeeValue.fill('');
    await this.SDAOngoingFeeValue.pressSequentially(value);
  }

  async getSDAOngoingFeeValue() {
    return await this.SDAOngoingFeeValue.inputValue();
  }

  async verifySDAOngoingFeeValue(expectedValue: string) {
    await this.SDAOngoingFeeValue.click();
    const actualValue = await this.getSDAOngoingFeeValue();
    expect.soft(actualValue).toBe(expectedValue);
  }

  get SDAOngoingFeeGSTValue() {
    return this.container.locator('#SDAOngoingFeeGSTValue');
  }

  get SDAOngoingFeeGSTValueErrorMessage() {
    return this.container.locator('#SDAOngoingFeeGSTValueErrorMessage');
  }

  async verifySDAOngoingFeeGSTValueErrorMessage(expectedValue: string) {
    await expect.soft(this.SDAOngoingFeeGSTValueErrorMessage).toHaveText(expectedValue);
  }

  async enterSDAOngoingFeeGSTValue(value: string) {
    await this.SDAOngoingFeeGSTValue.fill('');
    await this.SDAOngoingFeeGSTValue.pressSequentially(value);
  }

  async getSDAOngoingFeeGSTValue() {
    return await this.SDAOngoingFeeGSTValue.inputValue();
  }

  async verifySDAOngoingFeeGSTValue(expectedValue: string) {
    await this.SDAOngoingFeeGSTValue.click();
    const actualValue = await this.getSDAOngoingFeeGSTValue();
    expect.soft(actualValue).toBe(expectedValue);
  }

  async selectSDAOngoingFeeSymbol(symbol: '$' | '%') {
    const radioGroup = this.page.locator('.radio-group-symbol');
    const radioOption = radioGroup.locator('.radio-text', { hasText: symbol });
    await radioOption.click();
  }

  get SDAEstimatedPortfolioValue() {
    return this.container.locator('#SDAEstimatedPortfolioValue');
  }

  get SDAEstimatedPortfolioValueErrorMessage() {
    return this.container.locator('#SDAEstimatedPortfolioValueErrorMessage');
  }

  async verifySDAEstimatedPortfolioValueErrorMessage(expectedValue: string) {  
    await expect.soft(this.SDAEstimatedPortfolioValueErrorMessage).toHaveText(expectedValue);
  }

  async enterSDAEstimatedPortfolioValue(value: string) {
    await this.SDAEstimatedPortfolioValue.fill('');
    await this.SDAEstimatedPortfolioValue.pressSequentially(value);
  }

  async getSDAEstimatedPortfolioValue() {
    return await this.SDAEstimatedPortfolioValue.inputValue();
  }
  
  async verifySDAEstimatedPortfolioValue(expectedValue: string) {
    await this.SDAEstimatedPortfolioValue.click();
    const actualValue = await this.getSDAEstimatedPortfolioValue();
    expect.soft(actualValue).toBe(expectedValue);
  }
  
  get SDAEstimatedMonthlyFeeValue() {
    return this.container.locator('#SDAEstimatedMonthlyFeeValue');
  }
  
  async verifySDAEstimatedMonthlyFeeValue(expectedValue: string) {
    await this.SDAEstimatedMonthlyFeeValue.click();
    await expect.soft(this.SDAEstimatedMonthlyFeeValue).toHaveText(expectedValue);
  }

  async checkTypeOfServices(typeOfService: string) {
    await this.container.locator(TypeOfService[typeOfService]).locator('..').locator('span').click();
  }

  get otherServiceText() {
    return this.container.locator('#OtherServiceText');
  }

  async enterOtherServiceText(value: string) {
    await this.otherServiceText.fill('');
    await this.otherServiceText.pressSequentially(value);
  }

  async cashPlanInput(
  settingName: string,
  type: 'percent' | 'value',
  value: string
  ): Promise<void> {
    // Locate the <tr> based on the setting name (first column text match)
    //const row = this.container.locator(`tr:has(td.duration:has-text("${settingName}"))`);
    const row = this.container.locator(
      `tr:has(td.duration:has-text(/^${settingName.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')}$/))`
    );

    await row.waitFor();

    if (type === 'percent') {
      const percentInput = row.locator('input[name^="new"][name$="Rate"]');
      await percentInput.pressSequentially(value);
    } else if (type === 'value') {
      const valueInput = row.locator('input[name^="new"][name$="Amount"]');
      await valueInput.pressSequentially(value);
    } else {
      throw new Error(`Unknown input type "${type}"`);
    }
  }

}