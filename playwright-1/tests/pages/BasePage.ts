import { Page, Locator, expect } from '@playwright/test';
import { SidebarMenu } from './layout/SidebarMenu';
import { HeaderBar } from './layout/HeaderBar';
import { validateLinksFromLocator } from '../utils/link-utils';
import { BaseComponent } from './BaseComponent';

export class BasePage extends BaseComponent {
  readonly sidebar: SidebarMenu;
  readonly headerbar: HeaderBar;
  readonly container: Locator;
  readonly wizardContainer: Locator;
  readonly currentStep: Locator;

  constructor(protected readonly page: Page) {
    super(page);
    this.sidebar = new SidebarMenu(page);
    this.headerbar = new HeaderBar(page);
    this.container = page.locator('div.container-fluid').filter({ has: page.locator(':visible') }).first();
    //this.container = page.locator('div.container-fluid');
    this.wizardContainer = page.locator('.sticky-wizard-step');
    this.currentStep = this.wizardContainer.locator('.step-name-current');
  }

  protected getContainer(): Locator {
    return this.container;
  }

  async verifyCurrentWizardStep(expectedText: string) {
    if (process.env.WIZARD_STEP_NAME_CHECKED == 'true') await expect.soft(this.currentStep).toHaveText(expectedText);
  }

  async clickWizardStepByName(stepName: string): Promise<void> {
    const steps = this.page.locator('.wizard-stepper .wizard-step');
    const count = await steps.count();

    for (let i = 0; i < count; i++) {
      const step = steps.nth(i);
      const textLocator = step.locator('a.text');
      await textLocator.waitFor({ state: 'visible', timeout: 5000 });
      const textContent = (await textLocator.innerText()).trim();

      if (textContent.includes(stepName)) {
        await textLocator.click();
        return;
      }
    }

    throw new Error(`Wizard step with name "${stepName}" not found.`);
  }

  public getPage(): Page {
    return this.page;
  }

  async validateMainContentLinks(): Promise<void> {
    await validateLinksFromLocator(this.container, this.page);
  }

  async logout(): Promise<void> {
    await this.headerbar.logout();
    await this.verifyRedirectedToLogin();
  }

  async verifyRedirectedToLogin() {
    await expect.soft(this.page).toHaveURL(/home/);
    await this.page.waitForLoadState('load');
  }

  async verifyPageTitle(expectedTitle: string): Promise<void> {
    await this.headerbar.verifyPageTitle(expectedTitle);
  }

  async clickSubMenu(mainTab: string, subItem: string): Promise<void> {
    await this.sidebar.clickSubMenu(mainTab, subItem);
  }

  async verifyActiveTab(tabName: string): Promise<boolean> {
    const tabLocator = this.container.locator('ul.tabs-default li');

    const count = await tabLocator.count();
    for (let i = 0; i < count; i++) {
      const item = tabLocator.nth(i);
      const text = await item.locator('a').innerText();
      const isActive = await item.getAttribute('class');

      if (text.trim().toLowerCase().includes(tabName.toLowerCase())) {
        return isActive?.includes('active') ?? false;
      }
    }

    throw new Error(`Tab with name "${tabName}" not found`);
  }

  async verifyTabsAvailable(expectedTabs: string[]): Promise<void> {
    const tabItems = this.container.locator('ul.tabs-default li a');
    const actualTabs = await tabItems.allTextContents();
    const cleanedTabs = actualTabs.map(tab => tab.trim().toLowerCase());

    for (const expected of expectedTabs) {
      if (!cleanedTabs.includes(expected.toLowerCase())) {
        throw new Error(`Expected tab "${expected}" not found. Available tabs: ${actualTabs.join(', ')}`);
      }
    }
  }

  get buttonNext() {
    return this.container.locator('#btnNext');
  }

  async clickNext() {
    await this.buttonNext.click({ timeout: 120_000 });
  }

  get buttonSubmit() {
    return this.container.locator('#SubmitButton');
  }

  async clickSubmit() {
    if (!process.env.SUBMIT) {
      console.log('[NOT SUBMIT THE ACCOUNT] as setting in .env');
      return;
    }
    console.log('Completed the account creation.');

    await this.buttonSubmit.waitFor({ state: 'visible', timeout: 60_000 });

    await this.buttonSubmit.click({ timeout: 240_000 });
  }

  get buttonSave() {
    return this.container.locator('.btn-save');
  }

  async clickSave() {
    await this.buttonSave.click({ timeout: 120_000 });
  }

  get buttonPrevious() {
    return this.container.locator('.btn-previous');
  }

  async clickPrevious() {
    await this.buttonPrevious.click({ timeout: 120_000 });
  }

  async validateElementScreenshot(
    locator: Locator,
    snapshotName: string,
    options?: {
      maxDiffPixelRatio?: number;
      animations?: 'disabled' | 'allow';
      caret?: 'hide' | 'initial';
    }
  ) {
    const visualTestsEnabled = process.env.ENABLE_VISUAL_TESTS === 'true';

    if (!visualTestsEnabled) {
      console.log(`[VISUAL TEST SKIPPED] ${snapshotName}`);
      return;
    }

    await expect.soft(locator).toHaveScreenshot(
      snapshotName,
      {
        maxDiffPixelRatio: 0.01,
        animations: 'disabled',
        caret: 'hide',
        ...options,
      }
    );
  }
}