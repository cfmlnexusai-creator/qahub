// Description: Verify clicking 'Practice' in the sidebar expands the Reporting submenu.
// Command: npx playwright test referralpractice.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Referral/Practice', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').locator('.subMenureferral').click();

    await page.locator('.practiceReports').locator('.referralPracticeReport').click();

    await expect(page).toHaveURL(/practiceReports\/referralPracticeReport/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
