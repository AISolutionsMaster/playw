import { BasePage } from './BasePage';
import { Page } from '@playwright/test';
import { AccountTypes} from './constants';
import { PersonDetailsSection } from './NewAccountTrusteesPage';
import { CompanyDetailsSection, SMSFDetailsSection, TrusteeDetailsSection } from './forms/AccountDetailsSection';

/**
 * Represents the New Account Details page.
 * Manages interactions with personal, trustee, company, and SMSF details sections.
 */
export class NewAccountDetailsPage extends BasePage {
  private activeIndex = 0;

  /**
   * @param page - The Playwright page instance.
   */
  constructor(page: Page) {
    super(page);
  }

  /**
   * Sets the active person section by index.
   * @param index - The index of the person section to set as active.
   */
  setActive(index: number) {
    this.activeIndex = index;
  }

  get activePerson(): PersonDetailsSection {
    return new PersonDetailsSection(this.container, 'control', this.activeIndex, this);
  }

  get trusteeDetailsSection(): TrusteeDetailsSection {
    return new TrusteeDetailsSection(this.container, this);
  }

  get smsfDetailsSection(): SMSFDetailsSection {
    return new SMSFDetailsSection(this.container, this);
  }

  get companyDetailsSection(): CompanyDetailsSection {
    return new CompanyDetailsSection(this.container, this);
  }

  /**
   * Waits for the page to load and verifies the correct heading is visible.
   * @param accountType - The type of account (e.g., Super, Trust, Company).
   */
  async isLoaded(accountType: AccountTypes): Promise<void> {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    const headingText = this.getHeadingTextByAccountType(accountType);
    await this.container
      .getByRole('heading', { name: headingText })
      .waitFor({ state: 'visible' });
  }

  private getHeadingTextByAccountType(accountType: AccountTypes) {
    switch (accountType) {
      case AccountTypes.SUPER:
      case AccountTypes.PENSION:
      case AccountTypes.INDIVIDUAL:
      case AccountTypes.JOINT:
      case AccountTypes.SMSF_INDIVIDUAL:
      case AccountTypes.SMSF_CORPORATE:
        return 'Account Details';
      case AccountTypes.TRUST_INDIVIDUAL:
      case AccountTypes.TRUST_CORPORATE:
        return 'Trust Details';
      case AccountTypes.COMPANY:
        return 'Company Details';
      default:
        throw new Error(`Unknown account type: ${accountType}`);
    }
  }
}