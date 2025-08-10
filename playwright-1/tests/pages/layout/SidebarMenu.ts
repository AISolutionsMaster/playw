import { Locator, Page, expect } from '@playwright/test';

export class SidebarMenu {
  readonly container: Locator;
  readonly closeButton: Locator;

  constructor(private readonly page: Page) {
    this.container = page.locator('#siteWrapper');
    this.closeButton = this.container.locator('button.btn-nav-toggle');
  }
  
  async ensureExpanded() {
    const classAttr = await this.container.getAttribute('class');
    if (classAttr?.includes('nav-expanded')) return;

    if (await this.closeButton.isVisible().catch(() => false)) {
      await this.closeButton.click();
      await expect.soft(this.container).toHaveClass(/nav-expanded/);
    } else {
      throw new Error('Sidebar is collapsed and no visible toggle button found to expand it.');
    }
  }

  async clickSubMenu(sectionName: string, linkText: string) {

    await this.ensureExpanded();
    const sectionAttr = await this.container.getByRole('navigation').getByText(sectionName, { exact: true }).getAttribute('class');
    if (sectionAttr?.includes('active')) {
      await this.container.getByRole('link', { name: linkText }).click();
    } 
    else {
      await this.container.getByRole('navigation').getByText(sectionName, { exact: true }).click();
      await this.container.getByRole('link', { name: linkText }).waitFor({ state: 'visible' });
      await expect.soft(this.container.getByRole('navigation').getByText(sectionName, { exact: true }).locator('..')).toHaveClass(/active/);

      await this.container.getByRole('link', { name: linkText }).click();
    };
  }

}
