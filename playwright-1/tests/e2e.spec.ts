import { test } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';
import { HoldingsPage } from './pages/HoldingsPage';
import { SearchPage } from './pages/SearchPage';
import { CreateNewAccountPage } from './pages/CreateNewAccountPage';

test.describe('E2E Test Suite', () => {
  test.beforeEach(async ({ page}) => {
  })
  test('Verify user can login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('chansen687', 'Tester99');
    const dashboardPage = new DashboardPage(page);
    await dashboardPage.isLoaded();
    await dashboardPage.validateMainContentLinks();
    await dashboardPage.clickSubMenu('Account', 'Holdings');
    const searchPage = new SearchPage(page);
    await searchPage.isLoaded();
    await searchPage.validateMainContentLinks();
    await searchPage.verifyAccountStatusOptions();
    await searchPage.verifyActiveTab('Account search');
    await searchPage.verifyTabsAvailable(['Account search', 'Client search', 'Household search']);
    await searchPage.accountNameInput.fill('Aaron Hess');
    await searchPage.clickSearchButton();
    const holdingsPage = new HoldingsPage(page);
    await holdingsPage.isLoaded();
    await holdingsPage.validateMainContentLinks();
    await holdingsPage.verifyActiveTab('Dashboard');
    await holdingsPage.verifyTabsAvailable(['Dashboard', 'Holdings', 'Analytics', 'Performance', 'Transactions', 'Overview']);
    await holdingsPage.headerbar.createNew('Account');
    const createNewAccountPage = new CreateNewAccountPage(page);
    await createNewAccountPage.isLoaded();
    await createNewAccountPage.validateMainContentLinks();
    await createNewAccountPage.logout();
    })

})  



