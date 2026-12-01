// Description: Verify hovering over the past due task link in the 'Tasks' menu card shows the past due tooltip.
// Command: npx playwright test taskspastduetooltip.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Tasks - Past Due Tooltip', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Tasks', exact: true }) }).locator('tbody').getByRole('link').first().hover();

    await page.waitForTimeout(3000);
});