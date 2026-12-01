// Description: Verify clicking 'Messages' in the sidebar navigates to the Messages page.
// Command: npx playwright test messages.spec.js --headed

const { test, expect } = require('@playwright/test');

test('Sidebar - Messages', async ({ page }) => {
    await page.goto('https://practicemanager-e1.developmentmanagemy.care/dashboard');

    await page.locator('.side-menu').getByText('Messages', { exact: true }).click();

    await expect(page).toHaveURL(/messages/);

    //To wait for the page to load completely
    await page.waitForTimeout(5000);
});