// Description: Verify clicking the patient name link in the Oldest Invoices menu card opens the invoice detail page in a new tab.
// Command: npx playwright test oldestinvoicespatient.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Oldest Invoices - Patient Name', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    const link = page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Oldest Invoices', exact: true }) }).locator('tbody tr').first().getByRole('link').nth(1);
    if ((await link.count()) > 0) {
        const pageEvent = page.waitForEvent('popup');
        await link.click();
        const newPage = await pageEvent;
        await expect(newPage).toHaveURL(/invoices\/invoiceDetail\/recordid/);
        await newPage.waitForTimeout(5000);
    }
});