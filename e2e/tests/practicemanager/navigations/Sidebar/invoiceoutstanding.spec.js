// Description: Verify clicking 'Outstanding Invoices' in the sidebar expands the Financial submenu.
// Command: npx playwright test invoiceoutstanding.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Financial/Invoices/Outstanding Invoices', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('#sidebar').locator('.setFileName').click();

    await page.getByRole('listitem').filter({ hasText: 'Invoices' }).nth(1).click();

    await page.getByRole('link', { name: 'Outstanding Invoices' }).click();

    await expect(page).toHaveURL(/invoices\/outstandingInvoices/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});