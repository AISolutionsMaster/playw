import fs from 'fs';
import path from 'path';
import { test, expect } from './fixtures';
import { AccountTypes, BeneficiariesNonBidingRelationshipToMember, CompletionMethod, CountryMobileCodeOptions, CustomerTitles, FirstDocumentTypes, FirstPaymentMonthHalfYearlyOptions, FirstPaymentMonthOptions, FirstPaymentMonthQuaterlyOptions, FirstPaymentMonthYearlyOptions, PersonalVerificationMethods, PlanningApproachOptions, PlatformAccessOptions, PreferredContactMethods, ReferenceDateDayOptions, RiskProfileOptions, SecondDocumentTypes, VALID_AUSTRALIAN_ADDRESS} from './pages/constants';
import { faker } from '@faker-js/faker';
import { NewAccountPasswordSetupPage } from './pages/NewAccountPasswordSetupPage';
import { NewAccountLoginPage } from './pages/NewAccountLoginPage';
import { NewAccountTACPage } from './pages/NewAccountTaCPage';
const accountType = AccountTypes.PENSION 
const tmpDir = path.resolve(__dirname, '/lovetmp');
if (!fs.existsSync(tmpDir)) {
  fs.mkdirSync(tmpDir, { recursive: true });
}

test('Create new account pension', async ({ pages, isWizardStepNameCheck }, testInfo) => {
  process.env.WIZARD_STEP_NAME_CHECKED = isWizardStepNameCheck ? 'true' : 'false';
  const accountFirstName = 'aJohn.' + faker.string.alpha(10);
  const beneficiariesFirstName = 'bJohn.' + faker.string.alpha(10);
  const dashboard = pages.dashboardPage;
  await dashboard.visit();
  await dashboard.isLoaded();
  await dashboard.headerbar.createNew('Account');

  const newAccountPage = pages.newAccountPage;
  await newAccountPage.isLoaded();
  await newAccountPage.validateElementScreenshot(newAccountPage.container, 'superandpension.png');
  await newAccountPage.verifyDropdown('Risk profile (optional)', Object.values(RiskProfileOptions));
  await newAccountPage.verifyDropdown('Planning approach (optional)', Object.values(PlanningApproachOptions));
  await newAccountPage.selectDropdown('Practice', 'Mariner Wealth Advisers Pty Ltd');
  await newAccountPage.selectDropdown('Adviser', 'MAAANM0000001 Name');
  await newAccountPage.selectDropdown('Planning approach (optional)', PlanningApproachOptions.TRADITIONAL);
  await newAccountPage.selectDropdown('Risk profile (optional)', RiskProfileOptions.CONSERVATIVE);
  await newAccountPage.openAccount(accountType);

  const newAccountDetailsPage = pages.newAccountDetailsPage;
  await newAccountDetailsPage.isLoaded(AccountTypes.PENSION);
  await newAccountDetailsPage.verifyCurrentWizardStep('Step 1 - Account details');
  await newAccountDetailsPage.validateElementScreenshot(newAccountDetailsPage.container,'AccountDetail.png');
  await newAccountDetailsPage.selectRadio('New or existing client?', 'New');
  
  await newAccountDetailsPage.activePerson.verifyDropdown('Title', Object.values(CustomerTitles));
  await newAccountDetailsPage.activePerson.selectDropdown('Title', 'Mr');  
  await newAccountDetailsPage.activePerson.enterField('First name', '!');
  await newAccountDetailsPage.activePerson.verifyErrorMessage('First name', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountDetailsPage.activePerson.enterField('First name', accountFirstName);
  await newAccountDetailsPage.activePerson.enterField('Middle', '!');
  await newAccountDetailsPage.activePerson.verifyErrorMessage('Middle', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountDetailsPage.activePerson.enterField('Middle', 'Doe');
  await newAccountDetailsPage.activePerson.enterField('Surname', '!');
  await newAccountDetailsPage.activePerson.verifyErrorMessage('Surname', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountDetailsPage.activePerson.enterField('Surname', 'Smith');
  await newAccountDetailsPage.activePerson.validateDateField('Date of birth');

  await newAccountDetailsPage.activePerson.enterField('Town / City of birth', '!');
  await newAccountDetailsPage.activePerson.verifyErrorMessage('Town / City of birth', "Please enter only alphabetic characters.");
  await newAccountDetailsPage.activePerson.enterField('Town / City of birth', 'Sydney');
  await newAccountDetailsPage.activePerson.selectDropdown('Country of birth', 'Australia');
  await newAccountDetailsPage.activePerson.validateAllAddressInformation('Residential address', VALID_AUSTRALIAN_ADDRESS);
  await newAccountDetailsPage.activePerson.checkCheckbox('Specify different mailing address', true);
  await newAccountDetailsPage.activePerson.validateAllAddressInformation('Mailing address', VALID_AUSTRALIAN_ADDRESS);
    
  await newAccountDetailsPage.activePerson.enterField('Primary email address ', '@s.com.au');
  await newAccountDetailsPage.activePerson.checkCheckbox('Receive trade advice emails');
  await newAccountDetailsPage.activePerson.verifyDropdown('Primary mobile number', Object.values(CountryMobileCodeOptions));
  await newAccountDetailsPage.activePerson.selectDropdown('Primary mobile number', CountryMobileCodeOptions.AUSTRALIA);
  await newAccountDetailsPage.activePerson.enterField('Primary mobile number ', '!');
  await newAccountDetailsPage.activePerson.verifyErrorMessage('Primary mobile number', 'Please enter only numeric characters.');
  await newAccountDetailsPage.activePerson.enterField('Primary mobile number ', '0412345678');
  await newAccountDetailsPage.activePerson.verifyDropdown('Preferred contact method', Object.values(PreferredContactMethods));
  await newAccountDetailsPage.activePerson.selectDropdown('Preferred contact method', PreferredContactMethods.EMAIL);
  await newAccountDetailsPage.activePerson.verifyDropdown('Platform access', Object.values(PlatformAccessOptions));
  await newAccountDetailsPage.activePerson.selectDropdown('Platform access', PlatformAccessOptions.FULL_TRANSACT);
  await newAccountDetailsPage.activePerson.enterField('Tax file number (TFN)', '!');
  await newAccountDetailsPage.activePerson.verifyErrorMessage('Tax file number (TFN)', 'Please enter only numeric characters.');
  await newAccountDetailsPage.activePerson.enterField('Tax file number (TFN)', '123456782');
  await newAccountDetailsPage.activePerson.verifyDropdown('Verification method', Object.values(PersonalVerificationMethods));
  await newAccountDetailsPage.activePerson.selectDropdown('Verification method', PersonalVerificationMethods.NON_PHOTO_ID);
  await newAccountDetailsPage.activePerson.verifyDropdown('First document type', Object.values(FirstDocumentTypes));	
  await newAccountDetailsPage.activePerson.selectDropdown('First document type', FirstDocumentTypes.BIRTH_CERTIFICATE);
  await newAccountDetailsPage.activePerson.verifyDropdown('Second document type', Object.values(SecondDocumentTypes));
  await newAccountDetailsPage.activePerson.selectDropdown('Second document type', SecondDocumentTypes.RATES_NOTICE);
  await newAccountDetailsPage.activePerson.checkCheckbox('By ticking this box', true);
  
  await newAccountDetailsPage.clickNext();

  const newAccountBankInformationPage = pages.newAccountBankInformationPage;
  await newAccountBankInformationPage.isLoaded();
  await newAccountBankInformationPage.verifyCurrentWizardStep('Step 2 - Banking');
  await newAccountBankInformationPage.validateElementScreenshot(newAccountBankInformationPage.container,'Banking.png');
  await newAccountBankInformationPage.bankSection.enterField('Account Name', 'Account Name' );
  await newAccountBankInformationPage.bankSection.enterField('BSB', '!');
  await newAccountBankInformationPage.bankSection.verifyErrorMessage('BSB', 'Please enter only numeric characters.');
  await newAccountBankInformationPage.bankSection.enterFieldValidValue('BSB', 'BSB');
  await newAccountBankInformationPage.bankSection.enterField('Account Number','123456789');
  await newAccountBankInformationPage.clickNext();

  const newAccountRolloverDetailsPage = pages.newAccountRolloverDetailsPage;
  await newAccountRolloverDetailsPage.isLoaded();
  await newAccountRolloverDetailsPage.verifyCurrentWizardStep('Step 3 - Rollover details');
  await newAccountRolloverDetailsPage.validateElementScreenshot(newAccountRolloverDetailsPage.container,'RolloverDetail.png');
  const superFund1= newAccountRolloverDetailsPage.activeSuperFund
  await superFund1.enterSuperFundName('-');
  await superFund1.verifySuperFundNameErrorMessage();
  await superFund1.enterSuperFundName('love');
  await superFund1.enterSourceFundMemberNumber('-');
  await superFund1.verifySourceFundMemberNumberErrorMessage();
  await superFund1.enterSourceFundMemberNumber('Number1');
  await superFund1.enterUSI('-');
  await superFund1.verifyUSIErrorMessage();
  await superFund1.enterUSI('11');
  await superFund1.enterAmountToRollover('111');
  await newAccountRolloverDetailsPage.checkAddNewSuperFund();
  newAccountRolloverDetailsPage.setActiveSuperFund(1);
  const superFund2= newAccountRolloverDetailsPage.activeSuperFund
  await superFund2.enterSuperFundName('-');
  await superFund2.verifySuperFundNameErrorMessage();
  await superFund2.enterSuperFundName('love Bui');
  await superFund2.enterSourceFundMemberNumber('-');
  await superFund2.verifySourceFundMemberNumberErrorMessage();
  await superFund2.enterSourceFundMemberNumber('Number2');
  await superFund2.enterUSI('-');
  await superFund2.verifyUSIErrorMessage();
  await superFund2.enterUSI('22');
  await superFund2.enterAmountToRollover('222');
  await newAccountRolloverDetailsPage.clickNext();

  const newAccountPensionDetailsPage = pages.newAccountPensionDetailsPage;
  await newAccountPensionDetailsPage.isLoaded();
  await newAccountPensionDetailsPage.validateElementScreenshot(newAccountPensionDetailsPage.container,'PensionDetails.png');
  await newAccountPensionDetailsPage.verifyCurrentWizardStep('Step 4 - Pension details');
  await newAccountPensionDetailsPage.selectRadio('Frequency', 'Monthly');
  await newAccountPensionDetailsPage.getPage().waitForLoadState();
  await newAccountPensionDetailsPage.verifyDropdown('First payment month', Object.values(FirstPaymentMonthOptions));
  await newAccountPensionDetailsPage.selectDropdown('First payment month', FirstPaymentMonthOptions['JANUARY']);

  await newAccountPensionDetailsPage.selectRadio('Frequency', 'Quarterly');
  await newAccountPensionDetailsPage.getPage().waitForLoadState();
  await newAccountPensionDetailsPage.verifyDropdown('First payment month', Object.values(FirstPaymentMonthQuaterlyOptions));
  await newAccountPensionDetailsPage.selectDropdown('First payment month', FirstPaymentMonthQuaterlyOptions['MARCH']);

  await newAccountPensionDetailsPage.selectRadio('Frequency', 'Half-yearly');
  await newAccountPensionDetailsPage.getPage().waitForLoadState();
  await newAccountPensionDetailsPage.verifyDropdown('First payment month', Object.values(FirstPaymentMonthHalfYearlyOptions));
  await newAccountPensionDetailsPage.selectDropdown('First payment month', FirstPaymentMonthHalfYearlyOptions['JUNE']);
  
  await newAccountPensionDetailsPage.selectRadio('Frequency', 'Yearly', true);
  await newAccountPensionDetailsPage.getPage().waitForLoadState();
  await newAccountPensionDetailsPage.verifyDropdown('First payment month', Object.values(FirstPaymentMonthYearlyOptions));
  await newAccountPensionDetailsPage.selectDropdown('First payment month', FirstPaymentMonthYearlyOptions['JUNE']);
  
  await newAccountPensionDetailsPage.selectRadio('Nominated payment options', 'Per financial year');
  await newAccountPensionDetailsPage.selectRadio('Payment amount', '%');
  await newAccountPensionDetailsPage.enterPaymentAmount('!');
  await newAccountPensionDetailsPage.validatePaymentAmountError();
  await newAccountPensionDetailsPage.enterPaymentAmount('10.1');

  await newAccountPensionDetailsPage.selectRadio('Payment amount', '$');
  
  await newAccountPensionDetailsPage.enterPaymentAmount('!');
  await newAccountPensionDetailsPage.validatePaymentAmountError();
  await newAccountPensionDetailsPage.enterPaymentAmount('10.1');

  await newAccountPensionDetailsPage.clickNext();

  //await newAccountDetailsPage.clickWizardStepByName('Beneficiaries');
  const newAccountBeneficiariesPage = pages.newAccountBeneficiariesPage;
  await newAccountBeneficiariesPage.isLoaded(AccountTypes.PENSION);
  await newAccountBeneficiariesPage.verifyCurrentWizardStep('Step 5 - Beneficiaries');
  await newAccountBeneficiariesPage.validateElementScreenshot(newAccountBeneficiariesPage.container,'BeneficiariesReversionary.png');
  await newAccountBeneficiariesPage.selectBeneficiaryType('BindingLapsing');
  await newAccountBeneficiariesPage.validateElementScreenshot(newAccountBeneficiariesPage.container,'BeneficiariesBindingLapsing.png');
  await newAccountBeneficiariesPage.selectBeneficiaryType('BindingNonLapsing');
  await newAccountBeneficiariesPage.validateElementScreenshot(newAccountBeneficiariesPage.container,'BeneficiariesBindingNonLapsing.png');
  await newAccountBeneficiariesPage.selectBeneficiaryType('NoNomination');
  await newAccountBeneficiariesPage.validateElementScreenshot(newAccountBeneficiariesPage.container,'BeneficiariesNoNomination.png');  
  await newAccountBeneficiariesPage.selectBeneficiaryType('Nonbinding');
  await newAccountBeneficiariesPage.validateElementScreenshot(newAccountBeneficiariesPage.container,'BeneficiariesNonbinding.png');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('First name', beneficiariesFirstName);
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('Middle', 'Doe');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('Surname', 'Smith');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('DD','01');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('MM','01');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('YYYY','1990');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.verifyDropdown('Relationship to member', Object.values(BeneficiariesNonBidingRelationshipToMember));
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.selectDropdown('Relationship to member', BeneficiariesNonBidingRelationshipToMember.SPOUSE);
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterAllocationPercentage(0,'50');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.clickAddNewBeneficiaryButton();
  newAccountBeneficiariesPage.setActiveBeneficiaries('1');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('First name', beneficiariesFirstName);
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('Middle', 'Doe');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('Surname', 'Smith');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('DD','01');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('MM','01');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterField('YYYY','1990');
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.verifyDropdown('Relationship to member', Object.values(BeneficiariesNonBidingRelationshipToMember));
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.selectDropdown('Relationship to member', BeneficiariesNonBidingRelationshipToMember.SPOUSE);
  await newAccountBeneficiariesPage.activeNonBindingBeneficiaries.enterAllocationPercentage(1,'50');
  
  await newAccountBeneficiariesPage.clickNext();

  const newAccountInvestmentsAndFeesPage = pages.newAccountInvestmentsAndFees;
  await newAccountInvestmentsAndFeesPage.isLoaded();
  await newAccountInvestmentsAndFeesPage.verifyCurrentWizardStep('Step 6 - Cash, investment & fees');
  await newAccountInvestmentsAndFeesPage.validateElementScreenshot(newAccountInvestmentsAndFeesPage.container,'InvestmentsAndFees.png');
  await newAccountInvestmentsAndFeesPage.selectRadio('Do you want to open a managed portfolio?', 'Yes');
  await newAccountInvestmentsAndFeesPage.validateElementScreenshot(newAccountInvestmentsAndFeesPage.container,'InvestmentsAndFees_MDAYes.png');
  await newAccountInvestmentsAndFeesPage.selectRadio('Do you want to open a managed portfolio?', 'No');
  await newAccountInvestmentsAndFeesPage.verifyReferenceDateDayDropdown();
  await newAccountInvestmentsAndFeesPage.selectReferenceDateDayDropdown(ReferenceDateDayOptions[1]);
  await newAccountInvestmentsAndFeesPage.verifyReferenceDateMonthDropdown();
  await newAccountInvestmentsAndFeesPage.selectReferenceDateMonthDropdown('JANUARY');
  
  await newAccountInvestmentsAndFeesPage.verifyConsentExpiryDateText('31 May '+ (new Date().getFullYear() + 1));
  await newAccountInvestmentsAndFeesPage.verifyNextReferenceDateText('1 January ' + (new Date().getFullYear() + 1));
  await newAccountInvestmentsAndFeesPage.verifyRenewalPeriodEndDateText('1 May ' + (new Date().getFullYear() + 1));
  
  await newAccountInvestmentsAndFeesPage.enterSDAInitialFeeValue('!');
  await newAccountInvestmentsAndFeesPage.verifySDAInitialFeeValueErrorMessage('Please enter only numeric and the following characters: , .');
  
  await newAccountInvestmentsAndFeesPage.enterSDAInitialFeeValue('10.1');
  await newAccountInvestmentsAndFeesPage.verifySDAInitialFeeGSTValue('11.11');

  await newAccountInvestmentsAndFeesPage.enterSDAInitialFeeGSTValue('!');
  await newAccountInvestmentsAndFeesPage.verifySDAInitialFeeGSTValueErrorMessage('Please enter only numeric and the following characters: , .');
  
  await newAccountInvestmentsAndFeesPage.enterSDAInitialFeeGSTValue('22.22');
  await newAccountInvestmentsAndFeesPage.verifySDAInitialFeeValue('20.20');

  await newAccountInvestmentsAndFeesPage.enterSDAOngoingFeeValue('!');
  await newAccountInvestmentsAndFeesPage.verifySDAOngoingFeeValueErrorMessage('Please enter only numeric and the following characters: , .');
  await newAccountInvestmentsAndFeesPage.enterSDAOngoingFeeValue('10.1');
  await newAccountInvestmentsAndFeesPage.verifySDAOngoingFeeGSTValue('11.11');
  
  await newAccountInvestmentsAndFeesPage.enterSDAOngoingFeeGSTValue('!');
  await newAccountInvestmentsAndFeesPage.verifySDAOngoingFeeGSTValueErrorMessage('Please enter only numeric and the following characters: , .');
  await newAccountInvestmentsAndFeesPage.enterSDAOngoingFeeGSTValue('22.22');
  await newAccountInvestmentsAndFeesPage.verifySDAOngoingFeeValue('20.20');
  await newAccountInvestmentsAndFeesPage.verifySDAEstimatedMonthlyFeeValue('$1.85')

  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Review of your portfolio');
  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Investment/Account Management');
  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Strategic superannuation advice');
  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Settlement planning');
  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Investment advice');
  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Estate planning');
  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Contribution strategy');
  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Protection strategy');
  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Withdrawal advice');
  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Withdrawals/benefit payments');
  await newAccountInvestmentsAndFeesPage.checkTypeOfServices('Other');
  await newAccountInvestmentsAndFeesPage.enterOtherServiceText('Love is forever');
  await newAccountInvestmentsAndFeesPage.clickNext();

  const newAccountSupportingDocumentPage = pages.newAccountSupportingDocumentPage;
  await newAccountSupportingDocumentPage.isLoaded();
  await newAccountSupportingDocumentPage.verifyCurrentWizardStep('Step 7 - Documents');
  await newAccountSupportingDocumentPage.validateElementScreenshot(newAccountSupportingDocumentPage.container,'SupportingDocuments.png');
  const filePath = path.resolve(process.cwd(), 'test-data/uploadfile.pdf');
  await newAccountSupportingDocumentPage.bankStatementUploadLocator.setInputFiles(filePath);
  await newAccountSupportingDocumentPage.waitUploadBankStatementComplete(filePath, 0);
  await newAccountSupportingDocumentPage.certifiedIdentityVerificationUploadLocator.setInputFiles(filePath);
  await newAccountSupportingDocumentPage.waitUploadCertifiedIdentityVerificationComplete(filePath, 0);
  await newAccountSupportingDocumentPage.otherDocumentsUploadLocator.setInputFiles(filePath);
  await newAccountSupportingDocumentPage.waitUploadOtherDocumentsComplete(filePath, 0);
  await expect.soft(newAccountSupportingDocumentPage.buttonNext).toBeEnabled();
  await newAccountSupportingDocumentPage.clickNext();

  const newAccountReviewAndSubmitPage = pages.newAccountReviewAndSubmitPage;
  await newAccountReviewAndSubmitPage.isLoaded();
  await newAccountReviewAndSubmitPage.verifyCurrentWizardStep('Step 8 - Review and submit');
  await newAccountReviewAndSubmitPage.validateElementScreenshot(newAccountReviewAndSubmitPage.container,'ReviewAndSubmit.png');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('New account');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 1 - Account details');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 2 - Banking');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 3 - Rollover details');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 4 - Pension details');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 5 - Beneficiaries');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 6 - Cash, investment & fees');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 6 - Cash, investment & fees');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 7 - Documents');
  await newAccountReviewAndSubmitPage.getPage().waitForLoadState('domcontentloaded')
  await newAccountReviewAndSubmitPage.validateElementScreenshot(newAccountReviewAndSubmitPage.container,'ReviewAndSubmit_Expanded.png');
  await newAccountReviewAndSubmitPage.verifyDropdown('Please select how the client(s) will complete the application:', Object.values(CompletionMethod));
  await newAccountReviewAndSubmitPage.selectDropdown('Please select how the client(s) will complete the application:', CompletionMethod.ONLINE_APPLICATION);
  await newAccountReviewAndSubmitPage.selectRadio('Is the adviser an authorised person?', 'No');
  await newAccountReviewAndSubmitPage.selectRadio('Is the adviser an authorised person?', 'Yes');
  await newAccountReviewAndSubmitPage.selectRadio('Send trade confirmations and other correspondence to adviser?', 'No');
  await newAccountReviewAndSubmitPage.selectRadio('Send trade confirmations and other correspondence to adviser?', 'Yes');
  await newAccountReviewAndSubmitPage.selectRadio('Do you have client approval to send their account information to a nominated accounting data feed?', 'No');
  await newAccountReviewAndSubmitPage.selectRadio('Do you have client approval to send their account information to a nominated accounting data feed?', 'Yes');
  await newAccountReviewAndSubmitPage.selectRadio('Save application form to document library?', 'Yes');
  await newAccountReviewAndSubmitPage.checkCheckbox('Select this box to confirm and declare that the details outlined in this application are true and correct and you have maintained the necessary records and documentation.');
  await newAccountReviewAndSubmitPage.clickWizardStepByName('Review and submit');
  await newAccountReviewAndSubmitPage.clickSubmit();

  const tempFile = path.join(tmpDir, `PENSION_${testInfo.project.name}.json`);
      if (fs.existsSync(tempFile)) {
        fs.unlinkSync(tempFile);
      }    
  fs.writeFileSync(tempFile, JSON.stringify(accountFirstName));
    
});

test('Verify login for pension account', async ({ pages }, testInfo) => {
  const tempFile = path.join(tmpDir, `PENSION_${testInfo.project.name}.json`);
  const firstName = JSON.parse(fs.readFileSync(tempFile, 'utf-8'));
  const dashboard = pages.dashboardPage;
  const username = await dashboard.getUsernameFromEmail(firstName);
  const passwordLink = await dashboard.getPasswordSetupLink(firstName);
  const browserInstance = dashboard.getPage().context().browser();
  if (!browserInstance) {
    throw new Error('Browser instance is null');
  }
  const userContext = await browserInstance.newContext();
  const userPage = await userContext.newPage();
  await userPage.goto(passwordLink);

  const passwordSetupPage = new NewAccountPasswordSetupPage(userPage);
  await passwordSetupPage.isLoaded();
  await passwordSetupPage.setPassword('Tester99');

  const loginPage = new NewAccountLoginPage(userPage);
  await loginPage.getPage().waitForTimeout(10_000); // Wait for 10 seconds to ensure the page is fully loaded
  await loginPage.isLoaded();
  await loginPage.login(username, 'Tester99');

  const tacPage = new NewAccountTACPage(userPage);
  await tacPage.isLoaded();
  await tacPage.clickArrowButtonByText('New account');
  await tacPage.clickArrowButtonByText('Step 1 - Account details');
  await tacPage.clickArrowButtonByText('Step 2 - Banking');
  await tacPage.clickArrowButtonByText('Step 3 - Rollover details');
  await tacPage.clickArrowButtonByText('Step 4 - Pension details');
  await tacPage.clickArrowButtonByText('Step 5 - Beneficiaries');
  //await tacPage.clickArrowButtonByText('Step 6 - Cash, investment & fees');
  await tacPage.clickArrowButtonByText('Step 7 - Documents');
  
  await tacPage.getPage().waitForLoadState('domcontentloaded')
  await tacPage.validateElementScreenshot(tacPage.container,'TAC_Expanded.png');
  await tacPage.checkCheckbox('I confirm that the application is correct, current and complete.');
  await tacPage.checkCheckbox('I confirm that I am the applicant or, if more than one person makes the application, I am one of the applicants and I am authorised to make the application and make these acknowledgments together with the other applicants.');
  await tacPage.checkCheckbox('I have been provided with a copy of the Terms for the s Account Service.');
  await tacPage.checkCheckbox('I have provided my financial adviser with either original documents or certified copies of the original documents for my identity or the entities associated with this account to be verified as required by the Anti-Money Laundering and Counter-Terrorism Financing Act 2006.');
  await tacPage.checkCheckbox('I am investing in a Self Directed portfolio only.');
  await tacPage.checkCheckbox('All fees (including any administration fees, transaction costs or advice fees) associated with investing in the Self-directed portfolio(s) have been disclosed and I consent to and authorise the fees to be deducted from my account and be paid to the relevant licensee.');
  await tacPage.checkCheckbox('I have received and read a copy of the current s Financial Services Guide (FSG) and any other applicable disclosure document.');
  await tacPage.getPage().getByRole('button', { name: 'Confirm approval' }).click();
});
