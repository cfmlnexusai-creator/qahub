// Description: Verify clicking all header dropdowns in the 'Patient Reviews' menu card.
// Command: npx playwright test patientreviewsdropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Patient Reviews - Header Dropdowns', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Patient Reviews', exact: true }) }).getByRole('combobox', { name: 'All Ratings' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Patient Reviews', exact: true }) }).getByRole('combobox', { name: 'All Offices' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Patient Reviews', exact: true }) }).getByRole('combobox', { name: 'Any Provider' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');
});