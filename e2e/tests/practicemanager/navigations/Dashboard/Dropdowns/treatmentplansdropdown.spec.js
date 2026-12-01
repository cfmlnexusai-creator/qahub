// Description: Verify clicking the header dropdown in the 'Treatment Plans' menu card.
// Command: npx playwright test treatmentplansdropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Treatment Plans - Header Dropdown', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Treatment Plans', exact: true }) }).getByRole('combobox', { name: 'All Provider' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');
});