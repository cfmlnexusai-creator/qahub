// Description: Verify clicking all header dropdowns in the 'Incoming Referrals' menu card.
// Command: npx playwright test incomingreferralsdropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Incoming Referrals - Header Dropdowns', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Incoming Referrals', exact: true }) }).getByRole('combobox', { name: 'All Offices' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Incoming Referrals', exact: true }) }).getByRole('combobox', { name: 'Any Provider' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');
});