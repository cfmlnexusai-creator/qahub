// Description: Verify clicking the header dropdown in the 'Unread Messages' menu card.
// Command: npx playwright test unreadmessagesdropdown.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Unread Messages - Header Dropdown', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.dashboard-sortable-widget').filter({ has: page.getByRole('heading', { name: 'Unread Messages', exact: true }) }).getByRole('combobox', { name: 'Unread' }).click();
    await page.waitForTimeout(2000);
    await page.keyboard.press('Escape');
});