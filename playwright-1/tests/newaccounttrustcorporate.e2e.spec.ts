import fs from 'fs';
import path from 'path';
import { test, expect } from './fixtures';
import { AccountTypes, BeneficiaryCountryOptions, ChosenAccountingFeed, CompanyRegistered, CompanyTypes, CompanyVerificationMethods, CompletionMethod, CountryMobileCodeOptions, CountryOfBirthOptions, CustomerTitles, FirstDocumentTypes, ForeignCountryOptions, FOREIGNCURRENCY, PersonalVerificationMethods, PlanningApproachOptions, PreferredContactMethods, ReferenceDateDayOptions, RegulatorOptions, RiskProfileOptions, SecondDocumentTypes, SourceOfFundsOptions, SourceOfWealthOptions, TrusteesNotInContactReasons, TrusteeTypes, VALID_AUSTRALIAN_ADDRESS, VALID_NON_AUSTRALIAN_ADDRESS } from './pages/constants';
import { faker } from '@faker-js/faker';
import { NewAccountLoginPage } from './pages/NewAccountLoginPage';
import { NewAccountPasswordSetupPage } from './pages/NewAccountPasswordSetupPage';
import { NewAccountTACPage } from './pages/NewAccountTaCPage';

const accountType = AccountTypes.TRUST_CORPORATE; 
const tmpDir = path.resolve(__dirname, '/lovetmp');
if (!fs.existsSync(tmpDir)) {
  fs.mkdirSync(tmpDir, { recursive: true });
}

test(`Create new account as ${accountType}`, async ({ pages, isWizardStepNameCheck }, testInfo) => {
  process.env.WIZARD_STEP_NAME_CHECKED = isWizardStepNameCheck ? 'true' : 'false';
  const directorFirstName = 'dJohn.' + faker.string.alpha(10);
  const shareholderFirstName = 'sJohn.' + faker.string.alpha(10);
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
  await newAccountDetailsPage.trusteeDetailsSection.selectRadio('Is the corporate trustee registered overseas or are any of the controlling persons of the trust/corporate trustee a resident of another country/jurisdiction (excluding Australia) for tax purposes?', 'No');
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

  const newAccountCorporateTrusteePage = pages.newAccountCorporateTrusteePage;
  await newAccountCorporateTrusteePage.isLoaded();
  await newAccountCorporateTrusteePage.verifyCurrentWizardStep('Step 3 - Corporate Trustee');
  await newAccountCorporateTrusteePage.validateElementScreenshot(newAccountCorporateTrusteePage.container,'Trustee.png');
  await newAccountCorporateTrusteePage.verifyDropdown('Company type', Object.values(CompanyTypes));
  await newAccountCorporateTrusteePage.selectDropdown('Company type', CompanyTypes.AUSTRALIAN_PROPRIETARY);
  await newAccountCorporateTrusteePage.enterField('Company registered name','Company registered name');
  await newAccountCorporateTrusteePage.enterField('Company name', 'Company name');
  await newAccountCorporateTrusteePage.enterField('ABN', '!');
  await newAccountCorporateTrusteePage.verifyErrorMessage('ABN', 'Please enter only numeric characters.');
  await newAccountCorporateTrusteePage.enterFieldValidValue('ABN', 'ABN');
  //await newAccountCorporateTrusteePage.verifyDropdown('Country of registration', Object.values(CountryOfBirthOptions.AUSTRALIA));
  await newAccountCorporateTrusteePage.validateDateField('Date of registration');
  await newAccountCorporateTrusteePage.validateAllAddressInformation('Registered address', VALID_AUSTRALIAN_ADDRESS);

  await newAccountCorporateTrusteePage.verifyDropdown('Verification method', Object.values(CompanyVerificationMethods));
  await newAccountCorporateTrusteePage.selectDropdown('Verification method', CompanyVerificationMethods['AUSTRALIAN_PROPRIETARY']);
  await newAccountCorporateTrusteePage.verifyDropdown('Verification method', Object.values(CompanyRegistered), undefined, 1);
  await newAccountCorporateTrusteePage.selectDropdown('Verification method', CompanyRegistered['REGISTERED'], undefined, 1);
  await newAccountCorporateTrusteePage.enterFieldValidValue('ACN', 'ACN');
  await newAccountCorporateTrusteePage.checkCheckbox('By ticking this box, I declare that I have verified the Australian private or public company including any person or entity who owns or controls, directly or indirectly (e.g. directors and shareholder), the company as required by the AML / CTF Act and Rules, in the capacity of an AFSL holder or their authorised representative.', true);
  
  await newAccountCorporateTrusteePage.clickNext();

  const newAccountNewDirectorPage = pages.newAccountNewDirectorPage;
  await newAccountNewDirectorPage.isLoaded();
  await newAccountNewDirectorPage.verifyCurrentWizardStep('Step 4 - Directors');
  await newAccountNewDirectorPage.validateElementScreenshot(newAccountNewDirectorPage.container,'Directors.png');
  await newAccountNewDirectorPage.activeDirector.verifyDropdown('Title', Object.values(CustomerTitles));
  await newAccountNewDirectorPage.activeDirector.selectDropdown('Title', 'Mr');  
  await newAccountNewDirectorPage.activeDirector.enterField('First name', '!');
  await newAccountNewDirectorPage.activeDirector.verifyErrorMessage('First name', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountNewDirectorPage.activeDirector.enterField('First name', directorFirstName);
  await newAccountNewDirectorPage.activeDirector.enterField('Middle', '!');
  await newAccountNewDirectorPage.activeDirector.verifyErrorMessage('Middle', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountNewDirectorPage.activeDirector.enterField('Middle', 'Doe');
  await newAccountNewDirectorPage.activeDirector.enterField('Surname', '!');
  await newAccountNewDirectorPage.activeDirector.verifyErrorMessage('Surname', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountNewDirectorPage.activeDirector.enterField('Surname', 'Smith');
  await newAccountNewDirectorPage.activeDirector.validateDateField('Date of birth');

  await newAccountNewDirectorPage.activeDirector.enterField('Town / City of birth', '!');
  await newAccountNewDirectorPage.activeDirector.verifyErrorMessage('Town / City of birth', "Please enter only alphabetic characters.");
  await newAccountNewDirectorPage.activeDirector.enterField('Town / City of birth', 'Sydney');
  await newAccountNewDirectorPage.activeDirector.selectDropdown('Country of birth', 'Australia');
  
  await newAccountNewDirectorPage.activeDirector.validateAllAddressInformation('Residential address', VALID_AUSTRALIAN_ADDRESS);
  await newAccountNewDirectorPage.activeDirector.checkCheckbox('Specify different mailing address', true);
  await newAccountNewDirectorPage.activeDirector.validateAllAddressInformation('Mailing address', VALID_AUSTRALIAN_ADDRESS);
  
  await newAccountNewDirectorPage.activeDirector.enterField('Primary email address ', '@s.com.au');
  await newAccountNewDirectorPage.activeDirector.checkCheckbox('Receive trade advice emails');
  await newAccountNewDirectorPage.activeDirector.verifyDropdown('Primary mobile number', Object.values(CountryMobileCodeOptions));
  await newAccountNewDirectorPage.activeDirector.selectDropdown('Primary mobile number', CountryMobileCodeOptions.AUSTRALIA);
  await newAccountNewDirectorPage.activeDirector.enterField('Primary mobile number ', '!');
  await newAccountNewDirectorPage.activeDirector.verifyErrorMessage('Primary mobile number', 'Please enter only numeric characters.');
  await newAccountNewDirectorPage.activeDirector.enterField('Primary mobile number ', '0412345678');
  await newAccountNewDirectorPage.activeDirector.verifyDropdown('Preferred contact method', Object.values(PreferredContactMethods));
  await newAccountNewDirectorPage.activeDirector.selectDropdown('Preferred contact method', PreferredContactMethods.EMAIL);
  await newAccountNewDirectorPage.activeDirector.verifyDropdown('Source of wealth', Object.values(SourceOfWealthOptions));
  await newAccountNewDirectorPage.activeDirector.selectDropdown('Source of wealth', SourceOfWealthOptions.INCOME_FROM_EMPLOYMENT);
  await newAccountNewDirectorPage.activeDirector.verifyDropdown('Source of funds', Object.values(SourceOfFundsOptions));
  await newAccountNewDirectorPage.activeDirector.selectDropdown('Source of funds', SourceOfFundsOptions.INCOME_FROM_EMPLOYMENT);
  await newAccountNewDirectorPage.activeDirector.enterField('Tax file number ', '!');
  await newAccountNewDirectorPage.activeDirector.verifyErrorMessage('Tax file number ', 'Please enter only numeric characters.');
  await newAccountNewDirectorPage.activeDirector.enterField('Tax file number ', '123456782');
  await newAccountNewDirectorPage.activeDirector.verifyDropdown('Verification method', Object.values(PersonalVerificationMethods));
  await newAccountNewDirectorPage.activeDirector.selectDropdown('Verification method', PersonalVerificationMethods.NON_PHOTO_ID);
  await newAccountNewDirectorPage.activeDirector.verifyDropdown('First document type', Object.values(FirstDocumentTypes));	
  await newAccountNewDirectorPage.activeDirector.selectDropdown('First document type', FirstDocumentTypes.BIRTH_CERTIFICATE);
  await newAccountNewDirectorPage.activeDirector.verifyDropdown('Second document type', Object.values(SecondDocumentTypes));
  await newAccountNewDirectorPage.activeDirector.selectDropdown('Second document type', SecondDocumentTypes.RATES_NOTICE);
  await newAccountNewDirectorPage.activeDirector.checkCheckbox('By ticking this box', true);
  await newAccountNewDirectorPage.checkCheckbox('I / We confirm that the below named directors are all the directors of the company as they appear on the ASIC company extract dated within the last three months', true);
  await newAccountNewDirectorPage.clickNext();

  const newAccountAdditionalShareholderPage = pages.newAccountAdditionalShareholderPage;
  await newAccountAdditionalShareholderPage.isLoaded();
  await newAccountAdditionalShareholderPage.verifyCurrentWizardStep('Step 5 - Shareholders');
  await newAccountAdditionalShareholderPage.validateElementScreenshot(newAccountAdditionalShareholderPage.container,'Shareholders.png');
  await newAccountAdditionalShareholderPage.selectAddNewShareholderButton();
  await newAccountAdditionalShareholderPage.activeShareholder.verifyDropdown('Title', Object.values(CustomerTitles));
  await newAccountAdditionalShareholderPage.activeShareholder.selectDropdown('Title', 'Mr');
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('First name', '!');
  await newAccountAdditionalShareholderPage.activeShareholder.verifyErrorMessage('First name', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('First name', shareholderFirstName);
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Middle', '!');
  await newAccountAdditionalShareholderPage.activeShareholder.verifyErrorMessage('Middle', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Middle', 'Doe');
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Surname', '!');
  await newAccountAdditionalShareholderPage.activeShareholder.verifyErrorMessage('Surname', "Please enter only alphabetic and the following characters: - ' . ,");
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Surname', 'Smith');
  await newAccountAdditionalShareholderPage.activeShareholder.validateDateField('Date of birth');

  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Town / City of birth', '!');
  await newAccountAdditionalShareholderPage.activeShareholder.verifyErrorMessage('Town / City of birth', "Please enter only alphabetic characters.");
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Town / City of birth', 'Sydney');
  await newAccountAdditionalShareholderPage.activeShareholder.selectDropdown('Country of birth', 'Australia');
  await newAccountAdditionalShareholderPage.activeShareholder.validateAllAddressInformation('Residential address', VALID_AUSTRALIAN_ADDRESS);
  await newAccountAdditionalShareholderPage.activeShareholder.checkCheckbox('Specify different mailing address', true);
  await newAccountAdditionalShareholderPage.activeShareholder.validateAllAddressInformation('Mailing address', VALID_AUSTRALIAN_ADDRESS);
    
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Primary email address', '@s.com.au');
  await newAccountAdditionalShareholderPage.activeShareholder.checkCheckbox('Receive trade advice emails');
  await newAccountAdditionalShareholderPage.activeShareholder.verifyDropdown('Primary mobile number', Object.values(CountryMobileCodeOptions));
  await newAccountAdditionalShareholderPage.activeShareholder.selectDropdown('Primary mobile number', CountryMobileCodeOptions.AUSTRALIA);
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Primary mobile number', '!');
  await newAccountAdditionalShareholderPage.activeShareholder.verifyErrorMessage('Primary mobile number', 'Please enter only numeric characters.');
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Primary mobile number', '0412345678');
  await newAccountAdditionalShareholderPage.activeShareholder.verifyDropdown('Preferred contact method', Object.values(PreferredContactMethods));
  await newAccountAdditionalShareholderPage.activeShareholder.selectDropdown('Preferred contact method', PreferredContactMethods.EMAIL);
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Tax file number ', '!');
  await newAccountAdditionalShareholderPage.activeShareholder.verifyErrorMessage('Tax file number ', 'Please enter only numeric characters.');
  await newAccountAdditionalShareholderPage.activeShareholder.enterField('Tax file number ', '123456782');
  await newAccountAdditionalShareholderPage.activeShareholder.verifyDropdown('Verification method', Object.values(PersonalVerificationMethods));
  await newAccountAdditionalShareholderPage.activeShareholder.selectDropdown('Verification method', PersonalVerificationMethods.NON_PHOTO_ID);
  await newAccountAdditionalShareholderPage.activeShareholder.verifyDropdown('First document type', Object.values(FirstDocumentTypes));	
  await newAccountAdditionalShareholderPage.activeShareholder.selectDropdown('First document type', FirstDocumentTypes.BIRTH_CERTIFICATE);
  await newAccountAdditionalShareholderPage.activeShareholder.verifyDropdown('Second document type', Object.values(SecondDocumentTypes));
  await newAccountAdditionalShareholderPage.activeShareholder.selectDropdown('Second document type', SecondDocumentTypes.RATES_NOTICE);
  await newAccountAdditionalShareholderPage.activeShareholder.checkCheckbox('By ticking this box', true);
  await newAccountAdditionalShareholderPage.checkCheckbox('I / We confirm that there are no additional shareholders (with more than 25% shareholding) as per the ASIC company extract or foreign equivalent.', true);
  await newAccountAdditionalShareholderPage.clickNext();

  const newAccountBeneficiariesPage = pages.newAccountBeneficiariesPage;
  await newAccountBeneficiariesPage.isLoaded(accountType);
  await newAccountBeneficiariesPage.verifyCurrentWizardStep('Step 6 - Beneficiaries');
  await newAccountBeneficiariesPage.validateElementScreenshot(newAccountBeneficiariesPage.container,'Beneficiaries.png');
  await newAccountBeneficiariesPage.clickNext();

  const newAccountRolesPage = pages.newAccountRolesPage;
  await newAccountRolesPage.isLoaded();
  await newAccountRolesPage.verifyCurrentWizardStep('Step 7 - Roles');
  await newAccountRolesPage.validateElementScreenshot(newAccountRolesPage.container,'Roles.png');
  await newAccountRolesPage.selectAccountAuthority('All');
  await newAccountRolesPage.clickNext();
      
  const newAccountInvestmentsAndFeesPage = pages.newAccountInvestmentsAndFees;
  await newAccountInvestmentsAndFeesPage.isLoaded();
  await newAccountInvestmentsAndFeesPage.verifyCurrentWizardStep('Step 8 - Cash, investment & fees');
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
  await newAccountSupportingDocumentPage.verifyCurrentWizardStep('Step 9 - Documents');
  await newAccountSupportingDocumentPage.validateElementScreenshot(newAccountSupportingDocumentPage.container,'SupportingDocuments.png');
  const filePath = path.resolve(process.cwd(), 'test-data/uploadfile.pdf');
  await newAccountSupportingDocumentPage.authorisedSignatoriesUploadLocator.setInputFiles(filePath);
  await newAccountSupportingDocumentPage.waitUploadAuthorisedSignatoriesComplete(filePath, 0);
  await newAccountSupportingDocumentPage.authorisedSignatoriesUploadLocator.setInputFiles(filePath);
  await newAccountSupportingDocumentPage.waitUploadAuthorisedSignatoriesComplete(filePath, 1);
  await newAccountSupportingDocumentPage.ASICCompanyExtractUploadLocator.setInputFiles(filePath);
  await newAccountSupportingDocumentPage.waitUploadASICCompanyExtractComplete(filePath, 0);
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
  await newAccountReviewAndSubmitPage.verifyCurrentWizardStep('Step 10 - Review and submit');
  await newAccountReviewAndSubmitPage.validateElementScreenshot(newAccountReviewAndSubmitPage.container,'ReviewAndSubmit.png');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('New account');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 1 - Account details');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 2 - Banking');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 3 - Beneficiaries');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 4 - Corporate Trustee');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 5 - Directors');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 6 - Shareholders');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 7 - Roles');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 8 - Cash, investment & fees');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 8 - Cash, investment & fees');
  await newAccountReviewAndSubmitPage.clickArrowButtonByText('Step 9 - Documents');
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

  const tempFile = path.join(tmpDir, `TRUSTCORPORATE_${testInfo.project.name}.json`);  
  if (fs.existsSync(tempFile)) {
      fs.unlinkSync(tempFile);
  }    
  fs.writeFileSync(tempFile, JSON.stringify(directorFirstName));
    
});
    
test('Verify login for trust corporate account', async ({ pages }, testInfo) => {
  const tempFile = path.join(tmpDir, `TRUSTCORPORATE_${testInfo.project.name}.json`);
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
  await tacPage.clickArrowButtonByText('Step 3 - Beneficiaries');
  await tacPage.clickArrowButtonByText('Step 4 - Corporate Trustee');
  await tacPage.clickArrowButtonByText('Step 5 - Directors');
  await tacPage.clickArrowButtonByText('Step 6 - Shareholders');
  await tacPage.clickArrowButtonByText('Step 7 - Roles');
  await tacPage.clickArrowButtonByText('Step 8 - Cash, investment & fees');
  await tacPage.clickArrowButtonByText('Step 9 - Documents');
  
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

