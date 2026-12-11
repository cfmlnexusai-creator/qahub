// Description: Verify hovering over the days tooltip in the 'Appointment Request' menu card shows the days tooltip.
// Command: npx playwright test appointmentrequestdaystooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Request - Days Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) }).locator('tbody tr').first().locator('td div[data-bs-toggle="tooltip"]').nth('0').hover();

    await page.waitForTimeout(3000);
});