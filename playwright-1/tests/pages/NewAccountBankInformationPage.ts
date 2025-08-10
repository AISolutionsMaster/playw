import { BasePage } from './BasePage';
import { Page } from '@playwright/test';
import { BankSection, DomesticBankSection, ForeignCurrencyAccountSection } from './forms/BankSection';

export class NewAccountBankInformationPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get foreignCurrencyAccountSection(): ForeignCurrencyAccountSection {
    return new ForeignCurrencyAccountSection(this.container);
  }

  get domesticBankSection(): DomesticBankSection {
    return new DomesticBankSection(this.container);
  }

  get bankSection(): BankSection {
    return new BankSection(this.container)
  }

  async isLoaded(): Promise<void> {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.container.getByRole('heading', { name: 'Banking information' }).waitFor({ state: 'visible' });
  }
}