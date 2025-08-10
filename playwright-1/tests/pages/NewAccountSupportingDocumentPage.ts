import path from 'path';
import { BasePage } from './BasePage';
import { expect, Page } from '@playwright/test';

export class NewAccountSupportingDocumentPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.container.getByRole('heading', { name: 'Supporting documentation' }).waitFor({ state: 'visible' });
  }

  get authorisedSignatoriesUploadLocator(){
    return this.container.locator('#file-upload12');
  }

  async waitUploadAuthorisedSignatoriesComplete(filePath: string, index: number) {
    const fileName = path.basename(filePath); 
    const rowSelector = `[id="12Row_${index}"] .text-limited`;
    await expect.soft(this.page.locator(rowSelector)).toHaveText(fileName);
    
    const spinnerSelector = `#Document12_Id${index}ViewDiv i.fa-spinner`;
    await this.page.locator(spinnerSelector).waitFor({ state: 'hidden' });
  }

  get ASICCompanyExtractUploadLocator() {
    return this.container.locator('#file-upload1');
  }

  async waitUploadASICCompanyExtractComplete(filePath: string, index: number) {
    const fileName = path.basename(filePath); 
    await expect.soft(this.page.locator(`[id="1Row_${index}"] .text-limited`)).toHaveText(fileName);
    await this.page.locator(`#Document1_Id${index}ViewDiv i.fa-spinner`).waitFor({ state: 'hidden' });

  }

  get bankStatementUploadLocator() {
    return this.container.locator('#file-upload16');
  }

  async waitUploadBankStatementComplete(filePath: string, index: number) {
    const fileName = path.basename(filePath);
    await expect.soft(this.page.locator(`[id="16Row_${index}"] .text-limited`)).toHaveText(fileName);
    await this.page.locator(`#Document16_Id${index}ViewDiv i.fa-spinner`).waitFor({ state: 'hidden' });
  }

  get trustDeedUploadLocator() {
    return this.container.locator('#file-upload10');
  }

  async waitUploadTrustDeedComplete(filePath: string, index: number) {
    const fileName = path.basename(filePath); 
    await expect.soft(this.page.locator(`[id="10Row_${index}"] .text-limited`)).toHaveText(fileName);
    await this.page.locator(`#Document10_Id${index}ViewDiv i.fa-spinner`).waitFor({ state: 'hidden' });
  }  

  get certifiedIdentityVerificationUploadLocator() {
    return this.container.locator('#file-upload17');
  }

  async waitUploadCertifiedIdentityVerificationComplete(filePath: string, index: number) {
    const fileName = path.basename(filePath); 
    await expect.soft(this.page.locator(`[id="17Row_${index}"] .text-limited`)).toHaveText(fileName);
    await this.page.locator(`#Document17_Id${index}ViewDiv i.fa-spinner`).waitFor({ state: 'hidden' });
  }

  get identityVerificationUploadLocator() {
    return this.container.locator('#file-upload2');
  }

  async waitUploadIdentityVerificationComplete(filePath: string, index: number) {
    const fileName = path.basename(filePath); 
    await expect.soft(this.page.locator(`[id="2Row_${index}"] .text-limited`)).toHaveText(fileName);
    await this.page.locator(`#Document2_Id${index}ViewDiv i.fa-spinner`).waitFor({ state: 'hidden' });
  }

  get otherDocumentsUploadLocator() {
    return this.container.locator('#file-upload6');
  }

  async waitUploadOtherDocumentsComplete(filePath: string, index: number) {
    const fileName = path.basename(filePath); 
    await expect.soft(this.page.locator(`[id="6Row_${index}"] .text-limited`)).toHaveText(fileName);
    await this.page.locator(`#Document6_Id${index}ViewDiv i.fa-spinner`).waitFor({ state: 'hidden' });
  }
  
}