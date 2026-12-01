// Description: Verify clicking the header dropdown in the 'Tasks' menu card.
// Command: npx playwright test tasksdropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Tasks - Header Dropdown', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Tasks', exact: true }) }).getByRole('combobox', { name: 'Provider' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');
});