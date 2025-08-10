import fs from 'fs';
import path from 'path';
import { test, expect } from './fixtures';
import { AccountTypes, BeneficiaryCountryOptions, ChosenAccountingFeed, CompletionMethod, CountryMobileCodeOptions, CountryOfBirthOptions, CustomerTitles, FirstDocumentTypes, ForeignCountryForeignTax2Options, ForeignCountryOptions, FOREIGNCURRENCY, NoTinReasonOptions, PersonalVerificationMethods, PlanningApproachOptions, PreferredContactMethods, ReferenceDateDayOptions, RegulatorOptions, RiskProfileOptions, SecondDocumentTypes, SourceOfFundsOptions, SourceOfWealthOptions, TrusteesNotInContactReasons, TrusteeTypes, VALID_AUSTRALIAN_ADDRESS, VALID_NON_AUSTRALIAN_ADDRESS } from './pages/constants';
import { faker } from '@faker-js/faker';
import { NewAccountLoginPage } from './pages/NewAccountLoginPage';
import { NewAccountPasswordSetupPage } from './pages/NewAccountPasswordSetupPage';
import { NewAccountTACPage } from './pages/NewAccountTaCPage';

const accountType = AccountTypes.TRUST_INDIVIDUAL; 
const tmpDir = path.resolve(__dirname, '/lovetmp');
if (!fs.existsSync(tmpDir)) {
  fs.mkdirSync(tmpDir, { recursive: true });
}

test(`Create new account as ${accountType}`, async ({ pages, isWizardStepNameCheck }, testInfo) => {
  process.env.WIZARD_STEP_NAME_CHECKED = isWizardStepNameCheck ? 'true' : 'false';
  const beneficiariesFirstName = 'bJohn.' + faker.string.alpha(10);
  const trusteeFirstName = 'tJohn.' + faker.string.alpha(10);
  const dashboard = pages.dashboardPage;
  await dashboard.visit();
  await dashboard.isLoaded();
  await dashboard.headerbar.createNew('Account');

  const newAccountPage = pages.newAccountPage;
  await newAccountPage.isLoaded();
  await newAccountPage.selectRadio('Select account type', 'Investment');
  await newAccountPage.validateElementScreenshot(newAccountPage.container, 'investment.png');
  await newAccountPage.verifyDropdown('Risk profile (optional)', Object.values(RiskProfileOptions));
  await newAccountPage.verifyDropdown('Planning approach (optional)', Object.values(PlanningApproachOptions));
  await newAccountPage.selectDropdown('Practice', 'Mariner Wealth Advisers Pty Ltd');
  await newAccountPage.selectDropdown('Adviser', 'MAAANM0000001 Name');
  await newAccountPage.selectDropdown('Planning approach (optional)', PlanningApproachOptions.TRADITIONAL);
  await newAccountPage.selectDropdown('Risk profile (optional)', RiskProfileOptions.CONSERVATIVE);
  await newAccountPage.openAccount(accountType);

  const newAccountDetailsPage = pages.newAccountDetailsPage;
  await newAccountDetailsPage.isLoaded(accountType);
  await newAccountDetailsPage.verifyCurrentWizardStep('Step 1 - Trust details');
  await newAccountDetailsPage.validateElementScreenshot(newAccountDetailsPage.container,'AccountDetail.png');
  await newAccountDetailsPage.trusteeDetailsSection.validateSectionScreenshot();
  await newAccountDetailsPage.trusteeDetailsSection.selectRadio('Was the trust establised in Australia?', 'Yes');
  await newAccountDetailsPage.trusteeDetailsSection.verifyDropdown('Trust type', Object.values(TrusteeTypes));
  await newAccountDetailsPage.trusteeDetailsSection.selectDropdown('Trust type', TrusteeTypes.REGULATED_TRUST);
  await newAccountDetailsPage.trusteeDetailsSection.verifyDropdown('Regulator', Object.values(RegulatorOptions));
  await newAccountDetailsPage.trusteeDetailsSection.selectDropdown('Regulator', RegulatorOptions.ASIC);
  await newAccountDetailsPage.trusteeDetailsSection.selectRadio('Use ABN lookup or enter details manually?', 'ABN lookup');
  await newAccountDetailsPage.enterFieldValidValue('ABN', 'ABN');
  await newAccountDetailsPage.trusteeDetailsSection.enterField('Trust name', 'Trustee Name');
  await newAccountDetailsPage.trusteeDetailsSection.enterField('Account name', 'Trust Account Name');
  await newAccountDetailsPage.trusteeDetailsSection.enterField('Trust fund TFN', '123456789');
  await newAccountDetailsPage.trusteeDetailsSection.verifyErrorMessage('Trust fund TFN', 'Please enter a valid TFN');
  await newAccountDetailsPage.trusteeDetailsSection.enterFieldValidValue('Trust fund TFN','TFN');
  await newAccountDetailsPage.trusteeDetailsSection.validateDateField('Date of registration');

  await newAccountDetailsPage.trusteeDetailsSection.selectRadio('Are the trustee(s) in contact with the settlor?', 'No');
  await newAccountDetailsPage.trusteeDetailsSection.verifyDropdown('Please select the most appropriate response', Object.values(TrusteesNotInContactReasons));
  await newAccountDetailsPage.trusteeDetailsSection.selectDropdown('Please select the most appropriate response', TrusteesNotInContactReasons['NO_CONNECTION'] );
  await newAccountDetailsPage.trusteeDetailsSection.selectRadio('At the time the trust was established, was the contribution made by the settlor more than $10,000?','No');
  await newAccountDetailsPage.trusteeDetailsSection.selectDropdown('Title', 'Mr');
  await newAccountDetailsPage.trusteeDetailsSection.enterField('First name', trusteeFirstName);
  await newAccountDetailsPage.trusteeDetailsSection.enterField('Middle', 'Middle Name');
  await newAccountDetailsPage.trusteeDetailsSection.enterField('Surname', 'Surname');
  await newAccountDetailsPage.trusteeDetailsSection.selectRadio('Is there any other person or entity that exercises control (directly or indirectly) over the trust e.g. the appointer or the protector?', 'Yes');
  await newAccountDetailsPage.trusteeDetailsSection.selectRadio('Are any of the controlling persons of the trust a resident of another country/jurisdiction (excluding Australia for tax purposes)?', 'No');
  await newAccountDetailsPage.clickNext();

  const newAccountBankInformationPage = pages.newAccountBankInformationPage;
  await newAccountBankInformationPage.isLoaded();
  await newAccountBankInformationPage.verifyCurrentWizardStep('Step 2 - Banking');
  await newAccountBankInformationPage.validateElementScreenshot(newAccountBankInformationPage.container,'Banking.png');
  await newAccountBankInformationPage.domesticBankSection.verifyDropdown('Currency', ['AUD']);
  await newAccountBankInformationPage.domesticBankSection.enterField('Account Name','!');
  await newAccountBankInformationPage.domesticBankSection.verifyErrorMessage('Account Name', "Please enter only alphanumeric and the following characters: ( ) . , '  / & # -");
  await newAccountBankInformationPage.domesticBankSection.enterField('Account Name', 'Account Name');
  await newAccountBankInformationPage.domesticBankSection.enterField('BSB', 'a');
  await newAccountBankInformationPage.domesticBankSection.verifyErrorMessage('BSB', 'Please enter only numeric characters.');
  await newAccountBankInformationPage.domesticBankSection.enterFieldValidValue('BSB', 'BSB');
  await newAccountBankInformationPage.domesticBankSection.enterField('Account Number', 'a');
  await newAccountBankInformationPage.domesticBankSection.verifyErrorMessage('Account Number', 'Please enter only numeric characters.');
  await newAccountBankInformationPage.domesticBankSection.enterField('Account Number', '123');
  await newAccountBankInformationPage.domesticBankSection.enterField('Bank Name', 'NAB');
  await newAccountBankInformationPage.domesticBankSection.selectRadio('Does your client want to set up a Direct Debit facility on the account?', 'No');  
  await newAccountBankInformationPage.domesticBankSection.selectRadio('Make this account the nominated account for withdrawals', 'Yes');

  await newAccountBankInformationPage.foreignCurrencyAccountSection.verifyDropdown('Currency', Object.values(FOREIGNCURRENCY));
  await newAccountBankInformationPage.foreignCurrencyAccountSection.selectDropdown('Currency','USD');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.verifyDropdown('Beneficiary bank country', Object.values(ForeignCountryOptions));
  await newAccountBankInformationPage.foreignCurrencyAccountSection.selectDropdown('Beneficiary bank country', 'USA');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary bank name', '!');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.verifyErrorMessage('Beneficiary bank name', "Please enter only alphanumeric and the following characters: ( ) . , '  / & # -");
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary bank name', 'VCB');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary account name', '!');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.verifyErrorMessage('Beneficiary account name', "Please enter only alphanumeric and the following characters: ( ) . , '  / & # -");
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary account name', 'Account Name');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary bank account number', '!');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.verifyErrorMessage('Beneficiary bank account number', "Please enter only alphanumeric and the following characters: -");
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary bank account number', 'bank account number');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary bank SWIFT code', '!');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.verifyErrorMessage('Beneficiary bank SWIFT code', "Please enter only alphanumeric characters.");
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary bank SWIFT code', 'SWIFT');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary bank BIC', '!');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.verifyErrorMessage('Beneficiary bank BIC', "Please enter only alphanumeric characters.");
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary bank BIC', 'BIC');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary bank IBAN', '!');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.verifyErrorMessage('Beneficiary bank IBAN', "Please enter only alphanumeric characters.");
  await newAccountBankInformationPage.foreignCurrencyAccountSection.enterField('Beneficiary bank IBAN', 'IBAN');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.validateAllAddressInformation('Beneficiary address', VALID_NON_AUSTRALIAN_ADDRESS);
  await newAccountBankInformationPage.foreignCurrencyAccountSection.verifyDropdown('Beneficiary address', Object.values(BeneficiaryCountryOptions));
  await newAccountBankInformationPage.foreignCurrencyAccountSection.selectDropdown('Beneficiary address', 'USA');
  await newAccountBankInformationPage.foreignCurrencyAccountSection.checkCheckbox('Please add the intermediary bank account details (if known) by selecting the check box');
  await newAccountBankInformationPage.clickNext();

  const newAccountTrusteesPage = pages.newAccountTrusteesPage;
  await newAccountTrusteesPage.isLoaded();
  await newAccountTrusteesPage.verifyCurrentWizardStep('Step 3 - Trustees');
  await newAccountTrusteesPage.validateElementScreenshot(newAccountTrusteesPage.container,'Trustees.png');
  await newAccountTrusteesPage.activeTrustee.verifyDropdown('Title', Object.values(CustomerTitles));
  await newAccountTrusteesPage.activeTrustee.selectDropdown('Title', 'Mr');  
  await newAccountTrusteesPage.activeTrustee.enterField('First name', '!');
  await newAccountTrusteesPage.activeTrustee.verifyErrorMessage('First name', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountTrusteesPage.activeTrustee.enterField('First name', trusteeFirstName);
  await newAccountTrusteesPage.activeTrustee.enterField('Middle', '!');
  await newAccountTrusteesPage.activeTrustee.verifyErrorMessage('Middle', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountTrusteesPage.activeTrustee.enterField('Middle', 'Doe');
  await newAccountTrusteesPage.activeTrustee.enterField('Surname', '!');
  await newAccountTrusteesPage.activeTrustee.verifyErrorMessage('Surname', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountTrusteesPage.activeTrustee.enterField('Surname', 'Smith');
  await newAccountTrusteesPage.activeTrustee.validateDateField('Date of birth');

  await newAccountTrusteesPage.activeTrustee.enterField('Town / City of birth', '!');
  await newAccountTrusteesPage.activeTrustee.verifyErrorMessage('Town / City of birth', "Please enter only alphabetic characters.");
  await newAccountTrusteesPage.activeTrustee.enterField('Town / City of birth', 'Sydney');
  await newAccountTrusteesPage.activeTrustee.selectDropdown('Country of birth', 'Australia');

  await newAccountTrusteesPage.activeTrustee.validateAllAddressInformation('Residential address', VALID_AUSTRALIAN_ADDRESS);
  await newAccountTrusteesPage.activeTrustee.checkCheckbox('Specify different mailing address', true);
  await newAccountTrusteesPage.activeTrustee.validateAllAddressInformation('Mailing address', VALID_AUSTRALIAN_ADDRESS);
  
  await newAccountTrusteesPage.activeTrustee.enterField('Primary email address ', '@s.com.au');
  await newAccountTrusteesPage.activeTrustee.checkCheckbox('Receive trade advice emails');
  await newAccountTrusteesPage.activeTrustee.verifyDropdown('Primary mobile number', Object.values(CountryMobileCodeOptions));
  await newAccountTrusteesPage.activeTrustee.selectDropdown('Primary mobile number', CountryMobileCodeOptions.AUSTRALIA);
  await newAccountTrusteesPage.activeTrustee.enterField('Primary mobile number ', '!');
  await newAccountTrusteesPage.activeTrustee.verifyErrorMessage('Primary mobile number', 'Please enter only numeric characters.');
  await newAccountTrusteesPage.activeTrustee.enterField('Primary mobile number ', '0412345678');
  await newAccountTrusteesPage.activeTrustee.verifyDropdown('Preferred contact method', Object.values(PreferredContactMethods));
  await newAccountTrusteesPage.activeTrustee.selectDropdown('Preferred contact method', PreferredContactMethods.EMAIL);
  await newAccountTrusteesPage.activeTrustee.verifyDropdown('Source of wealth', Object.values(SourceOfWealthOptions));
  await newAccountTrusteesPage.activeTrustee.selectDropdown('Source of wealth', SourceOfWealthOptions.INCOME_FROM_EMPLOYMENT);
  await newAccountTrusteesPage.activeTrustee.verifyDropdown('Source of funds', Object.values(SourceOfFundsOptions));
  await newAccountTrusteesPage.activeTrustee.selectDropdown('Source of funds', SourceOfFundsOptions.INCOME_FROM_EMPLOYMENT);
  await newAccountTrusteesPage.activeTrustee.enterField('Tax file number ', '!');
  await newAccountTrusteesPage.activeTrustee.verifyErrorMessage('Tax file number ', 'Please enter only numeric characters.');
  await newAccountTrusteesPage.activeTrustee.enterField('Tax file number ', '123456782');
  await newAccountTrusteesPage.activeTrustee.verifyDropdown('Verification method', Object.values(PersonalVerificationMethods));
  await newAccountTrusteesPage.activeTrustee.selectDropdown('Verification method', PersonalVerificationMethods.NON_PHOTO_ID);
  await newAccountTrusteesPage.activeTrustee.verifyDropdown('First document type', Object.values(FirstDocumentTypes));	
  await newAccountTrusteesPage.activeTrustee.selectDropdown('First document type', FirstDocumentTypes.BIRTH_CERTIFICATE);
  await newAccountTrusteesPage.activeTrustee.verifyDropdown('Second document type', Object.values(SecondDocumentTypes));
  await newAccountTrusteesPage.activeTrustee.selectDropdown('Second document type', SecondDocumentTypes.RATES_NOTICE);
  await newAccountTrusteesPage.activeTrustee.checkCheckbox('By ticking this box', true);
  await newAccountTrusteesPage.clickNext();

  const newAccountBeneficiariesPage = pages.newAccountBeneficiariesPage;
  await newAccountBeneficiariesPage.isLoaded(accountType);
  await newAccountBeneficiariesPage.verifyCurrentWizardStep('Step 4 - Beneficiaries');
  await newAccountBeneficiariesPage.validateElementScreenshot(newAccountBeneficiariesPage.container,'Beneficiaries.png');
  await newAccountBeneficiariesPage.clickAddNewBeneficiaryButton();
  await newAccountBeneficiariesPage.activeBeneficiaries.selectDropdown('Title','Mr');
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyDropdown('Title', Object.values(CustomerTitles));
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('First name', '!');
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyErrorMessage('First name',"Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('First name', beneficiariesFirstName);
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('Middle', '!');
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyErrorMessage('Middle',"Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('Middle', 'Doe');
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('Surname', '!');
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyErrorMessage('Surname',"Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('Surname', 'Smith');
  await newAccountBeneficiariesPage.activeBeneficiaries.validateDateField('Date of birth');
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('Town / City of birth', '!');
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyErrorMessage('Town / City of birth',"Please enter only alphabetic characters.");
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('Town / City of birth', 'town');
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyDropdown('Country of birth', Object.values(CountryOfBirthOptions));
  await newAccountBeneficiariesPage.activeBeneficiaries.selectDropdown('Country of birth',CountryOfBirthOptions.AUSTRALIA);
  await newAccountBeneficiariesPage.activeBeneficiaries.validateAllAddressInformation('Residential address', VALID_AUSTRALIAN_ADDRESS);
  await newAccountBeneficiariesPage.activeBeneficiaries.checkCheckbox('Specify different mailing address', true);
  await newAccountBeneficiariesPage.activeBeneficiaries.validateAllAddressInformation('Mailing address', VALID_AUSTRALIAN_ADDRESS);
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('Primary email address','john@example.com');
  await newAccountBeneficiariesPage.activeBeneficiaries.checkCheckbox('Receive trade advice emails');

  await newAccountBeneficiariesPage.activeBeneficiaries.verifyDropdown('Primary mobile number', Object.values(CountryMobileCodeOptions));
  await newAccountBeneficiariesPage.activeBeneficiaries.selectDropdown('Primary mobile number', CountryMobileCodeOptions.AUSTRALIA);
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('Primary mobile number', '!');
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyErrorMessage('Primary mobile number','Please enter only numeric characters.');
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('Primary mobile number', '0412345678');
  
  await newAccountBeneficiariesPage.activeBeneficiaries.checkCheckbox('Add additional contact number');
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyDropdown('Additional contact number', Object.values(CountryMobileCodeOptions));
  await newAccountBeneficiariesPage.activeBeneficiaries.selectDropdown('Additional contact number', CountryMobileCodeOptions.AUSTRALIA);
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('(#)', '84', 'Additional contact number');
  await newAccountBeneficiariesPage.activeBeneficiaries.enterField('(#### ####)', '0974482806', 'Additional contact number');

  await newAccountBeneficiariesPage.activeBeneficiaries.verifyDropdown('Preferred contact method', Object.values(PreferredContactMethods));
  await newAccountBeneficiariesPage.activeBeneficiaries.selectDropdown('Preferred contact method', PreferredContactMethods.EMAIL);
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyDropdown('Verification method', Object.values(PersonalVerificationMethods));
  await newAccountBeneficiariesPage.activeBeneficiaries.selectDropdown('Verification method', PersonalVerificationMethods.NON_PHOTO_ID);
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyDropdown('First document type', Object.values(FirstDocumentTypes));	
  await newAccountBeneficiariesPage.activeBeneficiaries.selectDropdown('First document type', FirstDocumentTypes.BIRTH_CERTIFICATE);
  await newAccountBeneficiariesPage.activeBeneficiaries.verifyDropdown('Second document type', Object.values(SecondDocumentTypes));
  await newAccountBeneficiariesPage.activeBeneficiaries.selectDropdown('Second document type', SecondDocumentTypes.RATES_NOTICE);
  await newAccountBeneficiariesPage.activeBeneficiaries.checkCheckbox('By ticking this box', true);
  await newAccountBeneficiariesPage.clickNext();

  const newAccountRolesPage = pages.newAccountRolesPage;
  await newAccountRolesPage.isLoaded();
  await newAccountRolesPage.verifyCurrentWizardStep('Step 5 - Roles');
  await newAccountRolesPage.validateElementScreenshot(newAccountRolesPage.container,'Roles.png');
  await newAccountRolesPage.selectAccountAuthority('All');
  await newAccountRolesPage.clickNext();
      
  const newAccountInvestmentsAndFeesPage = pages.newAccountInvestmentsAndFees;
  await newAccountInvestmentsAndFeesPage.isLoaded();
  await newAccountInvestmentsAndFeesPage.verifyCurrentWizardStep('Step 6 - Cash, investment & fees');
  await newAccountInvestmentsAndFeesPage.validateElementScreenshot(newAccountInvestmentsAndFeesPage.container,'InvestmentsAndFees_MDANo.png');
  await newAccountInvestmentsAndFeesPage.selectRadio('Are you a retail client wishing to invest in a managed discretionary account (MDA) service where you are required to provide a statement of advice (SOA) from your financial adviser?', 'Yes');
  await newAccountInvestmentsAndFeesPage.validateElementScreenshot(newAccountInvestmentsAndFeesPage.container,'InvestmentsAndFees_MDAYes.png');
  await newAccountInvestmentsAndFeesPage.selectRadio('Are you a retail client wishing to invest in a managed discretionary account (MDA) service where you are required to provide a statement of advice (SOA) from your financial adviser?', 'No');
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

  await newAccountInvestmentsAndFeesPage.selectRadio('Do you want to add a banking product?', 'No');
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
  await newAccountSupportingDocumentPage.authorisedSignatoriesUploadLocator.setInputFiles(filePath);
  await newAccountSupportingDocumentPage.waitUploadAuthorisedSignatoriesComplete(filePath, 0);
  await newAccountSupportingDocumentPage.authorisedSignatoriesUploadLocator.setInputFiles(filePath);
  await newAccountSupportingDocumentPage.waitUploadAuthorisedSignatoriesComplete(filePath, 1);
  await newAccountSupportingDocumentPage.trustDeedUploadLocator.setInputFiles(filePath);
  await newAccountSupportingDocumentPage.waitUploadTrustDeedComplete(filePath, 0);
  await newAccountSupportingDocumentPage.identityVerificationUploadLocator.setInputFiles(filePath);
  await newAccountSupportingDocumentPage.waitUploadIdentityVerificationComplete(filePath, 0);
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
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 3 - Trustees');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 4 - Beneficiaries');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 5 - Roles');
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

  await newAccountReviewAndSubmitPage.verifyDropdown('Accounting platform', Object.values(ChosenAccountingFeed));
  await newAccountReviewAndSubmitPage.selectDropdown('Accounting platform', ChosenAccountingFeed.NONE);
  await newAccountReviewAndSubmitPage.selectRadio('Save application form to document library?', 'Yes');
  await newAccountReviewAndSubmitPage.checkCheckbox('I have completed the application based on information provided to me');
  await newAccountReviewAndSubmitPage.checkCheckbox('I have provided my client(s) with a copy of the Terms for the s Account Service;');
  await newAccountReviewAndSubmitPage.checkCheckbox('I have performed a verification of the identity of the client(s) and entities associated with this account as required by the Anti-Money Laundering and Counter-Terrorism Financing Act 2006 (AML/CTF Act) from the original documents provided by the client(s) or certified copies of the original documents. The AML/CTF verification documentation is retained and available upon future request if required by s.');
  await newAccountReviewAndSubmitPage.checkCheckbox('My client(s) is/are investing in a Self-directed portfolio only.');
  await newAccountReviewAndSubmitPage.checkCheckbox('I have provided my client(s) with a copy of the current s Financial Services Guide (FSG) and any other applicable disclosure document.');
  await newAccountReviewAndSubmitPage.checkCheckbox('All fees (including any administration fees, transaction costs or advice fees) associated with investing in the Self-directed portfolio(s) have been disclosed and the client(s) consents to and authorises the fees to be deducted from their account and be paid to the relevant licensee.');
  await newAccountReviewAndSubmitPage.clickWizardStepByName('Review and submit');
  await newAccountReviewAndSubmitPage.clickSubmit();

  const tempFile = path.join(tmpDir, `TRUSTINDIVIDUAL_${testInfo.project.name}.json`);  
  if (fs.existsSync(tempFile)) {
      fs.unlinkSync(tempFile);
  }    
  fs.writeFileSync(tempFile, JSON.stringify(beneficiariesFirstName));
    
});
    
test('Verify login for TRUST individual account', async ({ pages }, testInfo) => {
  const tempFile = path.join(tmpDir, `TRUSTINDIVIDUAL_${testInfo.project.name}.json`);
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
  await tacPage.clickArrowButtonByText('Step 3 - Trustees');
  await tacPage.clickArrowButtonByText('Step 4 - Beneficiaries');
  await tacPage.clickArrowButtonByText('Step 5 - Roles');
  await tacPage.clickArrowButtonByText('Step 6 - Cash, investment & fees');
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
