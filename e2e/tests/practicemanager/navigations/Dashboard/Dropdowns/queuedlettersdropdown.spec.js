// Description: Verify clicking the header dropdown in the 'Queued Letters' menu card.
// Command: npx playwright test queuedlettersdropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Queued Letters - Header Dropdown', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Queued Letters', exact: true }) }).getByRole('combobox', { name: 'Provider' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');
});