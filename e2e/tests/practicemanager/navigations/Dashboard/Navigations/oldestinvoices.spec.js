// Description: Verify clicking the action link on an invoice record in the Oldest Invoices menu card opens the invoice payment page in a new tab.
// Command: npx playwright test oldestinvoices.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Oldest Invoices - action', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const link = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Oldest Invoices', exact: true }) }).locator('tbody tr').first().getByRole('link').first();
    if ((await link.count()) > 0) {
        const pageEvent = page.waitForEvent('popup');
        await link.click();
        const newPage = await pageEvent;
        await expect(newPage).toHaveURL(/invoicePay\/invoice/);
        await newPage.waitForTimeout(5000);
    }
});