// Description: Verify clicking the header dropdown in the 'Collaborator Messages' menu card.
// Command: npx playwright test collaboratormessagesdropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Collaborator Messages - Header Dropdown', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Collaborator Messages', exact: true }) }).getByRole('combobox', { name: 'Unread' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');
});