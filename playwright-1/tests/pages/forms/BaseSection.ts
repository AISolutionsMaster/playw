import { Locator } from '@playwright/test';
import { BaseComponent } from '../BaseComponent';

export abstract class BaseSection extends BaseComponent {
  protected readonly section: Locator;
  protected readonly index: string | number;

  constructor(section: Locator, index: string | number) {
    super();
    this.section = section;
    this.index = index;
  }

  protected getContainer(): Locator {
    return this.section;
  }

  protected getIndex(): string | number {
    return this.index;
  }

  async clickButton(buttonName: string) {
    await this.section.locator(`.btn-primary:has-text("${buttonName}")`).first().click();
  }
}