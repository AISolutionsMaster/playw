import { test, expect } from './fixtures';

test('Multi-user login and navigation', async ({ multiUser }) => {
  await multiUser.initUser('admin');
  await multiUser.initUser('auditor');

  const adminPages = multiUser.getPageManager('admin');
  const auditorPages = multiUser.getPageManager('auditor');

  await adminPages.loginPage.goto();
  await adminPages.loginPage.login('adminUser', 'pass');
  await adminPages.dashboardPage.isLoaded();

  await auditorPages.loginPage.goto();
  await auditorPages.loginPage.login('auditorUser', 'pass');
  await auditorPages.dashboardPage.isLoaded();
});