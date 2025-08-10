import { Locator } from "@playwright/test";
import { BasePage } from "../BasePage";
import { BaseSection } from "./BaseSection";

export class BankSection extends BaseSection{
  constructor(container: Locator) {
    super(container.locator('.panel').filter({ hasText: 'Bank account details' }), '');
  }
}
  
export class DomesticBankSection extends BaseSection {
  constructor(container: Locator) {
    super(container.locator('.panel').filter({ hasText: 'Domestic bank account' }), '');
  }
}
  
export class ForeignCurrencyAccountSection extends BaseSection {
  
  constructor(private container: Locator) {
    super(container.locator('.panel').filter({ hasText: 'Foreign currency account' }), '');
  }
}