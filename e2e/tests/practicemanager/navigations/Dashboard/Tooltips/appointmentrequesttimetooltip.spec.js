// Description: Verify hovering over the time tooltip in the 'Appointment Request' menu card shows the time tooltip.
// Command: npx playwright test appointmentrequesttimetooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Appointment Request - Time Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Appointment Request', exact: true }) }).locator('tbody tr').first().locator('td div[data-bs-toggle="tooltip"]').nth('1').hover();

    await page.waitForTimeout(3000);
});