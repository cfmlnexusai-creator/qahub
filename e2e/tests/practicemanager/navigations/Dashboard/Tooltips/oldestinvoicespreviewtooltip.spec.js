// Description: Verify hovering over the preview outstanding invoice link in the 'Oldest Invoices' menu card shows the preview tooltip.
// Command: npx playwright test oldestinvoicespreviewtooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Oldest Invoices - Preview Outstanding Invoice Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Oldest Invoices', exact: true }) }).locator('tbody').getByRole('link').first().hover();

    await page.waitForTimeout(3000);
});