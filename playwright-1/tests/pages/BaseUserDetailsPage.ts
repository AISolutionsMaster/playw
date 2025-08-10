import { BasePage } from './BasePage';
import { Locator } from '@playwright/test';

import { BaseSection } from './forms/BaseSection';

/**
 * Base class for details sections (e.g., PersonDetailsSection, DirectorDetailsSection).
 * Contains shared locators and methods for handling individual details.
 */
export abstract class BaseUserDetailsSection extends BaseSection{
  
  constructor( protected container: Locator, protected sectionId: string, protected index: number, protected readonly base: BasePage
  ) {
    super(container.locator(`#${sectionId}_${index}`), '');
  }

  protected get suffix() {
    return `${this.index}`;
  }

/**
   * Validates the active person section by checking visibility of key elements.
   * @param index - The index of the person section to validate (defaults to activePersonIndex).
   */
  async validateUserDetailsScreenshot() {
    await this.base.validateElementScreenshot(this.section,`new-account-user-detail-page-${this.index}.png`)
  }

}