// Description: Verify clicking 'Adjustments' in the sidebar expands the Reporting submenu.
// Command: npx playwright test adjustmentreports.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Financial/Adjustments', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').getByRole('listitem').filter({ hasText: 'Financial' }).click();

    await page.locator('.practiceReports').locator('.adjustmentReports').click();

    await expect(page).toHaveURL(/practiceReports\/adjustmentReports/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
