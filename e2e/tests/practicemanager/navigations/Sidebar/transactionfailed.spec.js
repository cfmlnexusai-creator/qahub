// Description: Verify clicking 'Failed Transactions' in the sidebar expands the Financial submenu.
// Command: npx playwright test transactionfailed.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Financial/Transactions/Failed Transactions', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setFileName').click();

    await page.getByRole('listitem').filter({ hasText: 'Transactions' }).nth(1).click();

    await page.getByRole('link', { name: 'Failed Transactions' }).click();

    await expect(page).toHaveURL(/transactions\/failedtransactions/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});