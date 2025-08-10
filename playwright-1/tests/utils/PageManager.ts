import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { HoldingsPage } from '../pages/HoldingsPage';
import { SearchPage } from '../pages/SearchPage';
import { CreateNewAccountPage } from '../pages/CreateNewAccountPage';
import { NewAccountPage } from '../pages/NewAccountPage';
import { NewAccountDetailsPage } from '../pages/NewAccountDetailsPage';
import { NewAccountBankInformationPage } from '../pages/NewAccountBankInformationPage';
import { NewAccountRolloverDetailsPage } from '../pages/NewAccountRollOverDetailsPage';
import { NewAccountNewDirectorPage } from '../pages/NewAccountNewDirectorPage'
import { NewAccountAdditionalShareholderPage } from '../pages/NewAccountAdditionalShareholderPage';
import { NewAccountRolesPage } from '../pages/NewAccountRolesPage';
import { NewAccountInvestmentsAndFeesPage } from '../pages/NewAccountInvestmentsAndFeesPage';
import { NewAccountSupportingDocumentPage } from '../pages/NewAccountSupportingDocumentPage';
import { NewAccountReviewAndSubmitPage } from '../pages/NewAccountReviewAndSubmitPage';
import { NewAccountPensionDetailsPage } from '../pages/NewAccountPensionDetailsPage';
import { NewAccountBeneficiariesPage } from '../pages/NewAccountBeneficiariesPage';
import { NewAccountCorporateTrusteePage } from '../pages/NewAccountCorporateTrusteePage';
import { NewAccountTrusteesPage } from '../pages/NewAccountTrusteesPage';

export class PageManager {
  public readonly loginPage: LoginPage;
  public readonly dashboardPage: DashboardPage;
  public readonly holdingsPage: HoldingsPage;
  public readonly searchPage: SearchPage;
  public readonly createNewAccountPage?: CreateNewAccountPage;
  public readonly newAccountPage: NewAccountPage;
  public readonly newAccountDetailsPage: NewAccountDetailsPage;
  public readonly newAccountBankInformationPage: NewAccountBankInformationPage;
  public readonly newAccountRolloverDetailsPage: NewAccountRolloverDetailsPage;
  public readonly newAccountNewDirectorPage: NewAccountNewDirectorPage;
  public readonly newAccountAdditionalShareholderPage: NewAccountAdditionalShareholderPage;
  public readonly newAccountRolesPage: NewAccountRolesPage;
  public readonly newAccountInvestmentsAndFees: NewAccountInvestmentsAndFeesPage;
  public readonly newAccountSupportingDocumentPage: NewAccountSupportingDocumentPage;
  public readonly newAccountReviewAndSubmitPage: NewAccountReviewAndSubmitPage;
  public readonly newAccountPensionDetailsPage: NewAccountPensionDetailsPage;
  public readonly newAccountBeneficiariesPage: NewAccountBeneficiariesPage;
  public readonly newAccountCorporateTrusteePage: NewAccountCorporateTrusteePage;
  public readonly newAccountTrusteesPage: NewAccountTrusteesPage;

  constructor(private readonly page: Page) {
    this.loginPage = new LoginPage(page);
    this.dashboardPage = new DashboardPage(page);
    this.holdingsPage = new HoldingsPage(page);
    this.searchPage = new SearchPage(page);
    this.createNewAccountPage = new CreateNewAccountPage(page);
    this.newAccountPage = new NewAccountPage(page);
    this.newAccountDetailsPage = new NewAccountDetailsPage(page);
    this.newAccountBankInformationPage = new NewAccountBankInformationPage(page);
    this.newAccountRolloverDetailsPage = new NewAccountRolloverDetailsPage(page);
    this.newAccountNewDirectorPage = new NewAccountNewDirectorPage(page);
    this.newAccountAdditionalShareholderPage = new NewAccountAdditionalShareholderPage(page);
    this.newAccountRolesPage = new NewAccountRolesPage(page);
    this.newAccountInvestmentsAndFees = new NewAccountInvestmentsAndFeesPage(page);
    this.newAccountSupportingDocumentPage = new NewAccountSupportingDocumentPage(page);
    this.newAccountReviewAndSubmitPage = new NewAccountReviewAndSubmitPage(page);
    this.newAccountPensionDetailsPage = new NewAccountPensionDetailsPage(page);
    this.newAccountBeneficiariesPage = new NewAccountBeneficiariesPage(page);
    this.newAccountCorporateTrusteePage = new NewAccountCorporateTrusteePage(page);
    this.newAccountTrusteesPage = new NewAccountTrusteesPage(page);
  }
}