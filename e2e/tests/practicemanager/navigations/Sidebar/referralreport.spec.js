// Description: Verify clicking 'Referral' in the sidebar expands the Reporting submenu.
// Command: npx playwright test referralreport.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Referral/Referral', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenureferral').click();

    await page.locator('.practiceReports').locator('.referralReport').click();

    await expect(page).toHaveURL(/practiceReports\/referralReport/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
