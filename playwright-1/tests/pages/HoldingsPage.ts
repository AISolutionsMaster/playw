import { BasePage } from './BasePage';
import { expect, Locator, Page } from '@playwright/test';

export class HoldingsPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  getTabLocator(tabName: string) {
    return this.container.locator('div.submenu-level-3 ul.tabs-default li a').filter({ hasText: tabName });
  }

  getPerformanceSummary(performanceName: 'Opening balance' | 'Net deposits and withdrawals' | 'Investments return' | 'Closing balance' | 'Return*') {
    return this.container.locator('#PerformanceSummaryContent').getByText(performanceName, { exact: true }).first();
  }
    
  async performanceSummaryToHaveScreenShot(label: 'Opening balance' | 'Net deposits and withdrawals' | 'Investments return' | 'Closing balance' | 'Return*') {
    const performanceSummary = this.getPerformanceSummary(label);
    await performanceSummary.waitFor({ state: 'visible' });
  
    const controlValues = performanceSummary.locator('.control-value');

    // --- Step 1: Hide the text, minimizing layout shift ---
    await controlValues.evaluateAll(async (elements, labelText) => { // Pass labelText
      elements.forEach(el => {
        el.setAttribute('data-original-color', el.style.color || '');
        el.style.color = 'transparent';
        el.style.opacity = '0'; // Use opacity instead of font-size: 0
      });
        // Add a small delay.  This might help with rendering
      await new Promise(resolve => setTimeout(resolve, 10));
    
    }, label); // Pass the label to the pageEvaluate function
    
      // --- Step 2: Take screenshot ---
    try {
      await expect.soft(performanceSummary).toHaveScreenshot(
        `performance-summary-${label.toLowerCase().replace(/\s+/g, '-').replace(/\*/g, '')}.png`,
        {
          maxDiffPixelRatio: 0.02,
          animations: 'disabled',
          caret: 'hide',
        }
      );
    } catch (error) {
      console.error(`Screenshot comparison failed for: ${label}`);
      console.error(error);
    }
    
    // --- Step 3: Restore original text color and size---
    await controlValues.evaluateAll((elements) => {
      elements.forEach(el => {
        const originalColor = el.getAttribute('data-original-color');
        if (originalColor !== null) {
          el.style.color = originalColor;
          el.removeAttribute('data-original-color');
        }
        el.style.opacity = '';
      });
    });
  }
  
  async validatePerformanceSummary() {
    try {
      await Promise.all([
        this.performanceSummaryToHaveScreenShot('Opening balance'),
        this.performanceSummaryToHaveScreenShot('Net deposits and withdrawals'),
        this.performanceSummaryToHaveScreenShot('Investments return'),
        this.performanceSummaryToHaveScreenShot('Closing balance'),
        this.performanceSummaryToHaveScreenShot('Return*')
      ]);
    } catch (error) {
      console.error("Error during validatePerformanceSummary:", error);
      throw error;
    }
  }


  async selectDateRangeByLabel( label: 'Since inception' | 'Last 12 months' | 'FYTD' | 'Last 3 months') {
    const valueMap: Record<string, string> = {
      'Since inception': 'Inception',
      'Last 12 months': '12Month',
      'FYTD': 'TaxYTD',
      'Last 3 months': '3Month',
    };
    await this.container.locator('#DateRangeSelect').selectOption(valueMap[label]);

    const loadingSpinner = this.container.locator('.row.dashboard-tab div').locator('.loading-content');
    try {
      if (await loadingSpinner.isVisible({ timeout: 3000 })) {
        await loadingSpinner.waitFor({ state: 'hidden', timeout: 30000 });
      }
    } catch (error) {
      console.warn(`Warning: Spinner handling for '${label}' failed.`, error);
    }

    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
  }

  async validateCardScreenShot() {
    await this.cardSectionToHaveScreenShot('asset allocation');
    await this.cardSectionToHaveScreenShot('valuation');
    await this.cardSectionToHaveScreenShot('market movements');
    await this.cardSectionToHaveScreenShot('top 5 holdings');
    await this.cardSectionToHaveScreenShot('performance');
  }

  async performanceSection(label: 'Opening balance' | 'Net deposits and withdrawals' | 'Investments return' | 'Closing balance' | 'Return*') {
    const valueMap: Record<string, string> = {
      'Opening balance': 'Opening balance',
      'Net deposits and withdrawals': 'Net deposits and withdrawals',
      'Investments return': 'Investments return',
      'Closing balance': 'Closing balance',
      'Return*': 'Return*',
    };
  const performanceSection = this.container.locator('#performanceTable div').filter({ hasText: valueMap[label] });

  await performanceSection.waitFor({ state: 'visible' });
    return performanceSection;
  }

  async cardSection(label: 'valuation' | 'market movements' | 'asset allocation' | 'top 5 holdings' | 'performance') {
    const valueMap: Record<string, string> = {
    'valuation': 'valuation',
    'market movements': 'market movements',
    'asset allocation': 'asset allocation',
    'top 5 holdings': 'top 5 holdings',
    'performance': 'performance',
    };
    const cardSection = this.container.locator('.row.holdings-dashboard div').filter({ hasText: valueMap[label] }).nth(1);
      
    await cardSection.waitFor({ state: 'visible' });
    return cardSection;
  }

  async cardSectionToHaveScreenShot(label: 'valuation' | 'market movements' | 'asset allocation' | 'top 5 holdings' | 'performance') {
    const valueMap: Record<string, string> = {
      'valuation': 'valuation',
      'market movements': 'market movements',
      'asset allocation': 'asset allocation',
      'top 5 holdings': 'top 5 holdings',
      'performance': 'performance',
    };
    
    const cardSection = this.container.locator('.row.holdings-dashboard div').filter({ hasText: valueMap[label] }).nth(1);
    await cardSection.waitFor({ state: 'visible' });

    const loadingSpinner = cardSection.locator('.loading-content');
    try {
      if (await loadingSpinner.isVisible({ timeout: 3000 })) {
        await loadingSpinner.waitFor({ state: 'hidden', timeout: 30000 });
      }
    } catch (error) {
      console.warn(`Warning: Spinner handling for card '${label}' failed.`, error);
    }
    
    const masks: Locator[] = [];
    if (label === 'asset allocation' || label === 'market movements'|| label === 'top 5 holdings') {
      masks.push(cardSection.locator('.cell-right'));
    }
    if (label === 'valuation'|| label === 'performance') {
      masks.push(cardSection.locator('.dashboard-chart'));
    }

    const screenshotOptions = {
      maxDiffPixelRatio: 0.01,
      ...(masks.length > 0 && { mask: masks })
    };
    await expect.soft(cardSection).toHaveScreenshot(`card-section-${label}.png`, screenshotOptions);
  }
    
  
  async isLoaded() {
    await this.page.waitForLoadState('load');
    await this.page.waitForLoadState('networkidle');
    await this.container.waitFor({ state: 'visible' });
    await this.verifyPageTitle('Holdings'); 
    await this.getTabLocator('Dashboard').waitFor({ state: 'visible' });
    await this.selectDateRangeByLabel('Since inception');
  }

  async visit() {
    await this.page.goto(process.env.BASE_URL + `/ClientBase/NewAccounts/ProductPurchase.aspx`);
  }
}