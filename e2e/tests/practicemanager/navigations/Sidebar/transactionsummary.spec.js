// Description: Verify clicking 'Transaction Summary' in the sidebar expands the Reporting submenu.
// Command: npx playwright test transactionsummary.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Reporting/Financial/Transaction Summary', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.practiceReports').click();

    await page.locator('.practiceReports').getByRole('listitem').filter({ hasText: 'Financial' }).click();

    await page.locator('.practiceReports').locator('.transactionSummary').click();

    await expect(page).toHaveURL(/reports\/transactionSummary/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});
