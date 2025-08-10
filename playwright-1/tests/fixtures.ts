// fixtures.ts
import { test as baseTest, chromium, BrowserContext } from '@playwright/test';
import { PageManager } from './utils/PageManager';
import { MultiUserManager } from './utils/MultiUserManager';

export type PageFixtures = {
  pages: PageManager;
  multiUser: MultiUserManager;
  isWizardStepNameCheck: boolean;
};

const adminStates = [
  'playwright/.auth/admin5.json',
  'playwright/.auth/admin6.json',
  'playwright/.auth/admin7.json',
];

// Extend base test with a custom browser context
export const test = baseTest.extend<PageFixtures & { context: BrowserContext }>({
  context: async ({ browser }, use, testInfo) => {
    const index = testInfo.workerIndex % adminStates.length;
    const storageStatePath = adminStates[index];
    console.log(storageStatePath);
    const context = await browser.newContext({ storageState: storageStatePath });
    await use(context);
    await context.close();
  },

  page: async ({ context }, use) => {
    const page = await context.newPage();
    await use(page);
    await page.close();
  },

  pages: async ({ page }, use) => {
    const manager = new PageManager(page);
    await use(manager);
  },

  multiUser: async ({ context }, use) => {
    const multi = new MultiUserManager(context);
    await use(multi);
  },

  isWizardStepNameCheck: async ({}, use, testInfo) => {
    const isEnabled = testInfo.project.name.includes('1280');
    await use(isEnabled);
  },
});

export { expect } from '@playwright/test';
