import { test, expect } from './fixtures';

test.beforeEach(async ({ pages }) => {
  const loginPage = pages.loginPage;
  await loginPage.goto();
  await loginPage.login('love_admin_7', 'Tester99');

  const dashboard = pages.dashboardPage;
  await dashboard.isLoaded();
  await dashboard.validateMainContentLinks();
  await dashboard.clickSubMenu('Account', 'Holdings');

  const searchPage = pages.searchPage;
  await searchPage.isLoaded();
  await searchPage.verifyTabsAvailable(['Account search', 'Client search']);
  await searchPage.accountIDInput.fill('MS1012906');
  await searchPage.clickSearchButton();

}
);

test('UI last 12 months', async ({ pages }) => {
  const holdingsPage = pages.holdingsPage;
  await holdingsPage.isLoaded();
  await holdingsPage.selectDateRangeByLabel('Last 12 months');
  await holdingsPage.validateCardScreenShot();
});

test('UI last 3 months', async ({ pages }) => {
  const holdingsPage = pages.holdingsPage;
  await holdingsPage.isLoaded();
  await holdingsPage.selectDateRangeByLabel('Last 3 months');
  await holdingsPage.validateCardScreenShot();
});

test('UI since inception', async ({ pages }) => {
  const holdingsPage = pages.holdingsPage;
  await holdingsPage.isLoaded();
  await holdingsPage.selectDateRangeByLabel('Since inception');
  await holdingsPage.validateCardScreenShot();
});

test('UI year to date', async ({ pages }) => {
  const holdingsPage = pages.holdingsPage;
  await holdingsPage.isLoaded();
  await holdingsPage.selectDateRangeByLabel('FYTD');
  await holdingsPage.validateCardScreenShot();
  
});
