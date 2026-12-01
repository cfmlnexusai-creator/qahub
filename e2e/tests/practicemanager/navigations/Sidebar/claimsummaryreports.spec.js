// Description: Verify clicking 'Claim Summary' in the sidebar expands the Reporting submenu.
// Command: npx playwright test claimsummaryreports.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Insurance/Claim Summary', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenuinsurance_reports').click();

    await page.locator('.practiceReports').locator('.claimSummaryByCarrier').click();

    await expect(page).toHaveURL(/practiceReports\/claimSummaryByCarrier/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
