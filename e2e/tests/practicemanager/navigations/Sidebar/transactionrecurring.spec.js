// Description: Verify clicking 'Recurring Transactions' in the sidebar expands the Financial submenu.
// Command: npx playwright test transactionrecurring.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Financial/Transactions/Recurring Transactions', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setFileName').click();

    await page.getByRole('listitem').filter({ hasText: 'Transactions' }).nth(1).click();

    await page.getByRole('link', { name: 'Recurring Transactions' }).click();

    await expect(page).toHaveURL(/transactions\/recurringTransactions/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});