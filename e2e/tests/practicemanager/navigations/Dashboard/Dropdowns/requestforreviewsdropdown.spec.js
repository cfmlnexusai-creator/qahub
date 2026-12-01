// Description: Verify clicking all header dropdowns in the 'Request For Reviews' menu card.
// Command: npx playwright test requestforreviewsdropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Request For Reviews - Header Dropdowns', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Request For Reviews', exact: true }) }).getByRole('combobox', { name: 'All Offices' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Request For Reviews', exact: true }) }).getByRole('combobox', { name: 'Any Provider' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');
});