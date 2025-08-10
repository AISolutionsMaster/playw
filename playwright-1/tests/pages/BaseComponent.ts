import { expect, Page, type Locator } from '@playwright/test';
import { FIELD_TO_VALIDVALUE_MAP, VALIDVALUE } from './constants';
import path from 'path';
import { exec } from 'child_process';

export abstract class BaseComponent {
  protected abstract getContainer(): Locator;
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  getPage(): Page {
    return this.page;
  }

  
  async enterFieldValidValue(fieldName: string, valueKey: string ,  contextLabel?: string, order: number = 0): Promise<void> {
    const input = await this._getFieldLocator(fieldName, contextLabel, order);
    
    await input.fill('');
    await input.pressSequentially(this.getConstantValue(valueKey));
  }

  async verifySelectedValueDropdown(fieldName: string, expectedValue: string, attribute?: 'disabled', contextLabel?: string, order: number = 0): Promise<void> {
    const select = await this._getDropdownLocator(fieldName, contextLabel, order);

    const selectedOption = await select.locator('option[selected]').textContent();
    const selectedText = selectedOption?.trim() ?? '';

    expect.soft(selectedText).toBe(expectedValue);
    if (attribute === 'disabled') {
      const isDisabled = await select.isDisabled();
      if (!isDisabled) {
        throw new Error(`Field "${fieldName}" is expected to be disabled, but it's not.`);
      }
    }
  }


  async selectExistingUser(user: string): Promise<void> {
    await this.getPage().getByText(user).waitFor();
    await Promise.all([
      await this.getPage().getByText(user).click(),
      await this.getPage().waitForResponse(response => 
        response.url().includes('Autocomplete/AutocompleteAjaxManager.aspx') && response.status() === 200
      ),
    ]);
    await this.getPage().getByText(user).isHidden();
    await this.getPage().waitForLoadState('domcontentloaded');
  }

  async verifyField(
    fieldName: string,
    value: string,
    attribute?: 'readonly',
    contextLabel?: string,
    order: number = 0
    ): Promise<void> {
    const input = await this._getFieldLocator(fieldName, contextLabel, order);

    console.log(input);
    // Verify field value (optional, based on your parameter)
    await expect(input).toHaveValue(/.+/);
    const currentValue = await input.inputValue();
    if (currentValue !== value) {
      throw new Error(`Field "${fieldName}" value mismatch. Expected: "${value}", Actual: "${currentValue}"`);
    }

    // Verify attribute presence
    if (attribute) {
      const attrValue = await input.getAttribute(attribute);
      const isPresent = attrValue !== null;

      if (!isPresent) {
        throw new Error(`Field "${fieldName}" does not have attribute "${attribute}" as expected.`);
      }
    }
  }

  getConstantValue(fieldName: keyof typeof FIELD_TO_VALIDVALUE_MAP): string {
    const mapping = FIELD_TO_VALIDVALUE_MAP[fieldName];
    if (!mapping) {
      throw new Error(`No constant mapping found for field "${fieldName}"`);
    }

    const { key, subKey } = mapping;

    const value = subKey
      ? (VALIDVALUE[key] as Record<string, string>)[subKey]
      : VALIDVALUE[key];

    if (typeof value !== 'string') {
      throw new Error(`Constant value for field "${fieldName}" is not a string`);
    }

    return value;
  }

  async enterField(fieldName: string, value: string, contextLabel?: string, order: number = 0): Promise<void> {
    const input = await this._getFieldLocator(fieldName, contextLabel, order);
    await input.fill('');
    await input.pressSequentially(value, { delay: 50 });
    if (fieldName === 'Trust fund TFN') {
      await this.getContainer().locator(`div.form-group-vertical label.control-label:has-text("${fieldName}")`).nth(order).click();
    }
  }

  async verifyErrorMessage(fieldName: string, expectedMessage: string, contextLabel?: string, order: number = 0): Promise<void> {
    const errorSpan = await this._getErrorMessageLocator(fieldName, contextLabel, order);
    await expect.soft(errorSpan).toHaveText(expectedMessage, {
    timeout: 1000,
    });
  }

  async selectDropdown(fieldName: string, option: string, contextLabel?: string, order: number = 0): Promise<void> {
    const select = await this._getDropdownLocator(fieldName, contextLabel, order);
    await select.selectOption({ label: option });
  }

  async clickLink(fieldName: string, order: number = 0): Promise<void> {
    await this.getContainer().getByText(fieldName).click();
  }

  async verifyText(text: string, order: number = 0): Promise<void> {
    await expect(this.getContainer().getByText(text)).toContainText(text);
    // await page.getByText('How it works').click();
    // await page.getByText('Enter a valid ABN number (11').click({
    //   button: 'right'
    // });
    // await expect(page.getByText('Enter a valid ABN number (11')).toBeVisible();
    // await expect(page.locator('#abnLookupDiv')).toContainText('Enter a valid ABN number (11 digits) or ACN number (9 digits) to automatically populate details.');
  }

  async verifyDropdown(fieldName: string, expectedOptions: string[], contextLabel?: string, order: number = 0): Promise<void> {
    const select = await this._getDropdownLocator(fieldName, contextLabel, order);
    const actualOptions = await select.locator('option').allTextContents();
    const normalizedActual = actualOptions.map(opt => opt.trim());
    const normalizedExpected = expectedOptions.map(opt => opt.trim());
    expect.soft(normalizedActual).toEqual(normalizedExpected);
  }

  async checkCheckbox(label: string, check: boolean = true, countryLabel?: string): Promise<void> {
    let span: Locator;
    let checkBox: Locator;
    if (label === 'The client does not have a TIN' && countryLabel) {
      const index1 = (Number(countryLabel?.at?.(-1)) || 1) - 1;
      span = this.getContainer().locator(`input#noTin${index1}${this.getIndex() || ''} + span.checkbox-replace`);
      checkBox = this.getContainer().locator(`input#noTin${index1}${this.getIndex() || ''}`);

    } else {
      span = this.getContainer().getByRole('checkbox', { name: label }).locator('..').locator('span.checkbox-replace');
      checkBox = this.getContainer().getByRole('checkbox', { name: label });
    }

    const isChecked = await checkBox.evaluate((el) => (el as HTMLInputElement).checked);
    if (check !== isChecked) {
    await span.click();
    }
  }

  async verifyCheckbox(label: string, check: boolean = true, countryLabel?: string): Promise<void> {
    let span: Locator;
    if (label === 'The client does not have a TIN' && countryLabel) {
      const index1 = (Number(countryLabel?.at?.(-1)) || 1) - 1;
      span = this.getContainer().locator(`input#noTin${index1}${this.getIndex() || ''} + span.checkbox-replace`);
    } else {
      span = this.getContainer().getByRole('checkbox', { name: label });
    }

    const isChecked = await span.evaluate((el) => (el as HTMLInputElement).checked);
    expect.soft(isChecked).toEqual(check);
  }

  async selectRadio(fieldName: string, option: string, exact: boolean = false): Promise<void> {
    const select = await this._getRadioLocator(fieldName, option, exact);
    await select.click();
  }

  async enterAllAddressInformation(fieldName: string, address: {
    search: string;
    line1: string;
    line2?: string;
    line3?: string;
    line4?: string;
    foreignPostcode?: string;
    suburb?: string;
    state?: string;
    postcode?: string;
    country: string;
    isNonAustralian?: boolean;
  }): Promise<void> {
    if (fieldName !== 'Beneficiary address') {
      await this.enterField('Search Australian addresses...', address.search, fieldName);
    }
    await this.enterField('Line 1', address.line1, fieldName);
    if (address.line2) await this.enterField('Line 2', address.line2, fieldName);
    if (address.line3) await this.enterField('Line 3', address.line3, fieldName);
    if (address.isNonAustralian && fieldName !== 'Beneficiary address') {
      await this.checkCheckbox('Non-Australian address', true);
      if (address.line4) await this.enterField('Line 4', address.line4, fieldName);
      if (address.foreignPostcode) await this.enterField('Postcode/ZIP code', address.foreignPostcode, fieldName);
    } else {
      if (address.suburb) await this.enterField('Suburb', address.suburb, fieldName);
      if (address.state) await this.enterField('State', address.state, fieldName);
      if (address.postcode) await this.enterField('Postcode', address.postcode, fieldName);
    }
    await this.selectDropdown(fieldName, address.country);
  }

  async validateDateField(fieldName: string): Promise<void> {
    await this.enterField('DD', '!', fieldName);
    await this.verifyErrorMessage('DD', 'Please enter only numeric characters', fieldName);
    await this.enterField('DD', '01', fieldName);
    await this.enterField('MM', '!', fieldName);
    await this.verifyErrorMessage('MM', 'Please enter only numeric characters', fieldName);
    await this.enterField('MM', '01', fieldName);
    await this.enterField('YYYY', '!', fieldName);
    await this.verifyErrorMessage('YYYY', 'Please enter only numeric characters', fieldName);
    await this.enterField('YYYY', '1990', fieldName);
  }

  async validateAllAddressInformation(fieldName: string, address: {
    search: string;
    line1: string;
    line2?: string;
    line3?: string;
    line4?: string;
    foreignPostcode?: string;
    suburb?: string;
    state?: string;
    postcode?: string;
    country: string;
    isNonAustralian?: boolean;
  }): Promise<void> {
    if (fieldName !== 'Beneficiary address') {
      await this.enterField('Search Australian addresses...', address.search, fieldName);
    }
    await this.enterField('Line 1', '!', fieldName);
    await this.verifyErrorMessage('Line 1', "Please enter only alphanumeric and the following characters: ( ) . , '  / & # -", fieldName);
    await this.enterField('Line 1', address.line1, fieldName);
    if (address.line2) {
      await this.enterField('Line 2', '!', fieldName);
      await this.verifyErrorMessage('Line 2', "Please enter only alphanumeric and the following characters: ( ) . , '  / & # -", fieldName);
      await this.enterField('Line 2', address.line2, fieldName);
    }
    if (address.line3) {
      await this.enterField('Line 3', '!', fieldName);
      await this.verifyErrorMessage('Line 3', "Please enter only alphanumeric and the following characters: ( ) . , '  / & # -", fieldName);
      await this.enterField('Line 3', address.line3, fieldName);
    }
    if (address.isNonAustralian && fieldName !== 'Beneficiary address') {
      await this.checkCheckbox('Non-Australian address', true);
      if (address.line4) {
        await this.enterField('Line 4', '!', fieldName);
        await this.verifyErrorMessage('Line 4', "Please enter only alphanumeric and the following characters: ( ) . , '  / & # -", fieldName);
        await this.enterField('Line 4', address.line4, fieldName);
      }
      if (address.foreignPostcode) {
        await this.enterField('Postcode/ZIP code', '!', fieldName);
        await this.verifyErrorMessage('Postcode/ZIP code', "Please enter only numeric characters.", fieldName);
        await this.enterField('Postcode/ZIP code', address.foreignPostcode, fieldName);
      }
    } else {
      if (address.suburb) {
        await this.enterField('Suburb', '!', fieldName);
        await this.verifyErrorMessage('Suburb', "Please enter only alphabetic characters.", fieldName);
        await this.enterField('Suburb', address.suburb, fieldName);
      }
      if (address.state) {
        await this.enterField('State', '!', fieldName);
        await this.verifyErrorMessage('State', "Please enter only alphabetic characters.", fieldName);
        await this.enterField('State', address.state, fieldName);
      }
      if (address.postcode) {
        await this.enterField('Postcode', '!', fieldName);
        await this.verifyErrorMessage('Postcode', "Please enter only numeric characters.", fieldName);
        await this.enterField('Postcode', address.postcode, fieldName);
      }
    }
    await this.selectDropdown(fieldName, address.country);
  }

  async verifyAllAddressInformation(fieldName: string, address: {
    search: string;
    line1: string;
    line2?: string;
    line3?: string;
    line4?: string;
    foreignPostcode?: string;
    suburb?: string;
    state?: string;
    postcode?: string;
    country: string;
    isNonAustralian?: boolean;
  }, attribute?: 'readonly'): Promise<void> {
    await this.verifyField('Line 1', address.line1, 'readonly', fieldName);
    if (address.line2) await this.verifyField('Line 2', address.line2, 'readonly', fieldName);
    if (address.line3) await this.verifyField('Line 3', address.line3, 'readonly', fieldName);
    if (address.line4) await this.verifyField('Line 4', address.line4, 'readonly', fieldName);
    if (address.foreignPostcode) await this.verifyField('Postcode/ZIP code', address.foreignPostcode, 'readonly', fieldName);
    if (address.suburb) await this.verifyField('Suburb', address.suburb, 'readonly', fieldName);
    if (address.state) await this.verifyField('State', address.state, 'readonly', fieldName);
    if (address.postcode) await this.verifyField('Postcode', address.postcode, 'readonly', fieldName);
    if (address.country) await this.verifySelectedValueDropdown(fieldName, address.country,'disabled');
  }

  protected async _getFieldLocator(fieldName: string, contextLabel?: string, order: number = 0): Promise<Locator> {
    console.log(`Getting field locator for ${fieldName} ${contextLabel} ${order}`);
    const container = this.getContainer();
    if (contextLabel === 'Registered address' || contextLabel === 'Mailing address' || contextLabel === 'Residential address') {
      return container.locator(`div.form-group-vertical:has(label.control-label:has-text("${contextLabel}"))`).getByPlaceholder(fieldName, { exact: true });
    } else if (contextLabel === 'Beneficiary address') {
      return container.getByPlaceholder(fieldName);
    } else if (['DD', 'MM', 'YYYY'].includes(fieldName) && contextLabel) {
      return container.locator(`div.form-group-vertical label.control-label:has-text("${contextLabel}") ~ div.row input[placeholder="${fieldName}"]`);
    } else if (['Line 1', 'Line 2', 'Line 3', 'Line 4', 'Postcode', 'State', 'Suburb', 'Search'].includes(fieldName) && contextLabel) {
      return container.locator(`div.row:has(label:has-text("${contextLabel}")) input[placeholder="${fieldName}"]`);
    } else if (['DD', 'MM', 'YYYY', '(#)', '(#### ####)'].includes(fieldName)) {
      return container.getByPlaceholder(fieldName);
    } else if (fieldName === 'Tax file number (TFN)') {
      return container.getByPlaceholder('Please enter the TFN');
    } else {
      return container.locator(`div.form-group-vertical:has(label.control-label:has-text("${fieldName}")) input[type="text"]`).nth(order);
    }
  }

  protected async _getErrorMessageLocator(fieldName: string, contextLabel?: string, order: number = 0): Promise<Locator> {
    console.log(`Getting error message field locator for ${fieldName} ${contextLabel} ${order}`);
    const container = this.getContainer();
    if (contextLabel === 'Registered address' || contextLabel === 'Mailing address' || contextLabel === 'Residential address') {
      return container.locator(`div.form-group-vertical:has(label.control-label:has-text("${contextLabel}"))`).getByPlaceholder(fieldName, { exact: true }).locator('..').locator('span.error-message');
    } else if (contextLabel === 'Beneficiary address') {
      return container.getByPlaceholder(fieldName).locator('..').locator('span.error-message');
    } else if (['DD', 'MM', 'YYYY'].includes(fieldName) && contextLabel) {
      return container.locator(`div.form-group-vertical:has(label.control-label:has-text("${contextLabel}"))`).getByPlaceholder('YYYY', { exact: true }).locator('..').locator('span.error-message');
    } else if (['Line 1', 'Line 2', 'Line 3', 'Line 4', 'Postcode', 'State', 'Suburb', 'Search'].includes(fieldName) && contextLabel) {
      return container.locator(`div.row:has(label:has-text("${contextLabel}")) input[placeholder="${fieldName}"]`);
    } else if (['DD', 'MM', 'YYYY', '(#)', '(#### ####)'].includes(fieldName)) {
      return container.getByPlaceholder(fieldName).locator('..').locator('span.error-message');
    } else if (fieldName === 'Tax file number (TFN)') {
      return container.getByPlaceholder('Please enter the TFN').locator('..').locator('span.error-message');
    } else {
      return container.locator(`div.form-group-vertical:has(label.control-label:has-text("${fieldName}")) input[type="text"]`).nth(order).locator('..').locator('span.error-message');
    }
  }

  protected async _getDropdownLocator(fieldName: string, contextLabel?: string, order: number = 0): Promise<Locator> {
    console.log(`Getting dropdown locator for field: ${fieldName}, contextLabel: ${contextLabel}`);
    const container = this.getContainer();
    if (fieldName === 'Registered address' || fieldName === 'Mailing address' || fieldName === 'Residential address') {
      return container.locator(`div.form-group-vertical:has(label.control-label:has-text("${fieldName}")) div.controls-select select`).nth(order);
    } else if (fieldName.includes('Country of foreign tax residence')) {
      const index1 = (Number(fieldName?.at?.(-1)) || 1) - 1;
      return container.locator(`#foreignCountryTaxResidence${index1}${this.getIndex() || ''}`);
    } else if (fieldName.includes('address')) {
      return container.locator(`div.row:has(label:has-text("${fieldName}")) div.controls-select select`).nth(order);
    } else if (fieldName.includes('Reason for no TIN') && contextLabel) {
      const index1 = (Number(contextLabel?.at?.(-1)) || 1) - 1;
      return container.locator(`#noTinReason${index1}${this.getIndex() || ''}`);
    }
    return container.locator(`div.form-group-vertical:has(label.control-label:has-text("${fieldName}")) div.controls-select select`).nth(order);
  }

  protected async _getRadioLocator(fieldName: string, option: string, exact: boolean = false): Promise<Locator> {
    console.log(`Getting radio locator for field: ${fieldName}`);
    return this.getContainer().locator(`div.form-group-vertical:has(label.control-label:has-text("${fieldName}"))`).getByLabel(option, { exact }).locator('..').locator('span');
  }

  protected getIndex(): string | number | undefined {
    return undefined;
  }

  
  async getUsernameFromEmail(name: string): Promise<string> {
    const scriptPath = path.resolve(__dirname, '../../read_shared_mbox_msgs.ps1');

    const command = (mode: 'check' | 'wait') =>
      `powershell.exe -NoProfile -ExecutionPolicy Bypass -File "${scriptPath}" -Name "${name}" -Mode "${mode}"`;

    // Step 1: Check if email with name already exists
    const existingUsername = await this.runPowerShell(command('check'));
    if (existingUsername) {
      console.log(`Email greeting ${name} already exists. Username: ${existingUsername}`);
      return existingUsername;
    }

    // Step 2: Poll and wait for new email with name in greeting
    console.log(`Waiting for new email greeting ${name}...`);
    const newUsername = await this.runPowerShell(command('wait')) ?? '';
    console.log(`New email with greeting ${name} received. Username: ${newUsername}`);
    return newUsername;
  }

  private async runPowerShell(command: string): Promise<string | null> {
    return await new Promise((resolve, reject) => {
      exec(command, (error, stdout, stderr) => {
        if (error) {
          console.error(`PowerShell error: ${error.message}`);
          reject(error);
          return;
        }
        if (stderr) {
          console.warn(`PowerShell stderr: ${stderr}`);
        }
        const output = stdout.trim();
        resolve(output || null);
      });
    });
  }

  async getPasswordSetupLink(name: string): Promise<string> {
  const scriptPath = path.resolve(__dirname, '../../read_shared_mbox_msgs.ps1');
  const command = `powershell.exe -NoProfile -ExecutionPolicy Bypass -File "${scriptPath}" -Name "${name}" -GetPasswordLink`;

  const link = await this.runPowerShell(command);
  if (!link) {
    throw new Error(`Password setup link not found for ${name}`);
  }
  console.log(`Password setup link: ${link}`);
  return link;
}

}