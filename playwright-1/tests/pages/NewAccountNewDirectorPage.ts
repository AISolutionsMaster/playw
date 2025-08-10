import { BasePage } from './BasePage';
import { Page } from '@playwright/test';
import { DirectorDetailsSection } from './forms/DirectorDetailsSection';

export class NewAccountNewDirectorPage extends BasePage {
  private activeDirectorIndex = 0;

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
  setActiveDirector(index: number) {
    this.activeDirectorIndex = index;
  }

  get activeDirector(): DirectorDetailsSection {
    return new DirectorDetailsSection(this.container, 'control', this.activeDirectorIndex, this);
  }

  get confirmDirectorCheckbox() {
    return this.container.locator('input#DirectorsMatchExtract');
  }

  async isLoaded(): Promise<void> {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.locator('div.page-header h1').filter({ hasText: /^Directors$/ }).waitFor({ state: 'visible' });
  }
  }